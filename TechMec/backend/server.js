const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer();
const PORT = 3000;

// Caminho do arquivo SQLite dentro da pasta backend
const DB_PATH = path.join(__dirname, 'techmec.db');

// Libera requisições mesmo se o HTML for aberto pelo Live Server
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve os arquivos HTML, CSS e JS da pasta principal (TechMec)
app.use(express.static(path.join(__dirname, '..')));

let db;

// Funções auxiliares para usar async/await com sqlite3
function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function abrirBanco() {
  return new Promise((resolve, reject) => {
    const conexao = new sqlite3.Database(DB_PATH, (err) => {
      if (err) reject(err);
      else resolve(conexao);
    });
  });
}

async function inicializarBanco() {
  db = await abrirBanco();

  // Ativa o suporte a chaves estrangeiras no SQLite
  await run('PRAGMA foreign_keys = ON');

  await run(`
    CREATE TABLE IF NOT EXISTS clientes (
      id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      telefone TEXT NOT NULL,
      veiculo TEXT NULL,
      criado_em DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS servicos (
      id_servico INTEGER PRIMARY KEY AUTOINCREMENT,
      codigo TEXT NOT NULL,
      nome TEXT NOT NULL,
      descricao TEXT NOT NULL,
      ativo INTEGER DEFAULT 1
    )
  `);

  await run(`
    CREATE TABLE IF NOT EXISTS agendamentos (
      id_agendamento INTEGER PRIMARY KEY AUTOINCREMENT,
      id_cliente INTEGER NOT NULL,
      id_servico INTEGER NOT NULL,
      data_preferida DATE NULL,
      observacoes TEXT NULL,
      status TEXT DEFAULT 'pendente' CHECK (status IN ('pendente', 'confirmado', 'em_diagnostico', 'concluido', 'cancelado')),
      criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_agendamento_cliente
        FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
        ON DELETE CASCADE,
      CONSTRAINT fk_agendamento_servico
        FOREIGN KEY (id_servico) REFERENCES servicos(id_servico)
        ON DELETE RESTRICT
    )
  `);

  const row = await get('SELECT COUNT(*) AS total FROM servicos');
  if (row.total === 0) {
    await run(`
      INSERT INTO servicos (codigo, nome, descricao) VALUES
      ('01', 'Diagnóstico eletrônico', 'Identificamos falhas no motor e nos sistemas eletrônicos antes de recomendar o reparo.'),
      ('02', 'Troca de óleo e filtros', 'Trocamos o óleo e os filtros conforme as especificações do seu veículo.'),
      ('03', 'Freios e suspensão', 'Conferimos o desgaste dos componentes para manter a estabilidade e a segurança na direção.'),
      ('04', 'Revisão preventiva', 'Verificamos itens essenciais para ajudar a evitar imprevistos na estrada.'),
      ('05', 'Elétrica automotiva', 'Avaliamos bateria, alternador e circuitos para descobrir a origem da falha.'),
      ('06', 'Ar-condicionado', 'Checamos o funcionamento do sistema e indicamos a manutenção necessária.')
    `);
  }

  console.log('Banco "techmec.db" e tabelas prontos.');
}

async function registrarAgendamento(req, res) {
  if (!db) {
    return res.status(503).json({
      sucesso: false,
      mensagem: 'Banco de dados ainda não inicializado.'
    });
  }

  const nome = (req.body.nome || '').trim();
  const telefone = (req.body.telefone || '').trim();
  const servicoNome = (req.body.servico || '').trim();
  const veiculo = (req.body.veiculo || '').trim() || null;
  const dataPreferida = req.body.data_preferida || null;
  const observacoes = (req.body.observacoes || '').trim() || null;

  if (!nome || !telefone || !servicoNome) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Preencha nome, telefone e serviço.'
    });
  }

  try {
    await run('BEGIN TRANSACTION');

    // 1. Grava o cliente
    const resultCliente = await run(
      'INSERT INTO clientes (nome, telefone, veiculo) VALUES (?, ?, ?)',
      [nome, telefone, veiculo]
    );
    const idCliente = resultCliente.lastID;

    // 2. Busca o serviço (ignora maiúsculas/espaços; se não existir, cria)
    let idServico;
    const servicoExistente = await get(
      'SELECT id_servico FROM servicos WHERE LOWER(TRIM(nome)) = LOWER(TRIM(?)) LIMIT 1',
      [servicoNome]
    );

    if (servicoExistente) {
      idServico = servicoExistente.id_servico;
    } else {
      const novoServico = await run(
        'INSERT INTO servicos (codigo, nome, descricao) VALUES (?, ?, ?)',
        ['99', servicoNome, 'Serviço solicitado pelo formulário do site']
      );
      idServico = novoServico.lastID;
    }

    // 3. Grava o agendamento
    const resultAgendamento = await run(
      `INSERT INTO agendamentos (id_cliente, id_servico, data_preferida, observacoes)
       VALUES (?, ?, ?, ?)`,
      [idCliente, idServico, dataPreferida, observacoes]
    );

    await run('COMMIT');

    return res.json({
      sucesso: true,
      mensagem: `Agendamento #${resultAgendamento.lastID} registrado com sucesso! Em breve a TechMec entrará em contato.`
    });
  } catch (erro) {
    await run('ROLLBACK');
    console.error('Erro ao salvar agendamento:', erro.message);
    return res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao salvar no banco: ' + erro.message
    });
  }
}

app.post('/backend/agendar.php', upload.none(), registrarAgendamento);
app.post('/api/agendar', upload.none(), registrarAgendamento);

app.get('/api/agendamentos', async (req, res) => {
  try {
    const rows = await all(`
      SELECT 
        a.id_agendamento,
        c.nome AS cliente,
        c.telefone,
        c.veiculo,
        s.nome AS servico,
        a.data_preferida,
        a.observacoes,
        a.status,
        a.criado_em
      FROM agendamentos a
      INNER JOIN clientes c ON a.id_cliente = c.id_cliente
      INNER JOIN servicos s ON a.id_servico = s.id_servico
      ORDER BY a.criado_em DESC
    `);
    res.json(rows);
  } catch (erro) {
    res.status(500).json({ erro: 'Falha ao buscar agendamentos.' });
  }
});

inicializarBanco()
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`Servidor TechMec rodando em http://localhost:${PORT}`);
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`A porta ${PORT} já está em uso. Feche o terminal antigo e rode novamente.`);
      } else {
        console.error('Erro ao iniciar servidor:', err.message);
      }
    });
  })
  .catch((erro) => {
    console.error('Erro ao inicializar o SQLite:', erro.message);
  });