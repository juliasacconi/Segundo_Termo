CREATE DATABASE IF NOT EXISTS techmec_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE techmec_db;

-- 1. Tabela de Clientes
CREATE TABLE clientes (
  id_cliente INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  telefone VARCHAR(25) NOT NULL,
  veiculo VARCHAR(100) NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabela do Catálogo de Serviços
CREATE TABLE servicos (
  id_servico INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(10) NOT NULL,
  nome VARCHAR(100) NOT NULL,
  descricao TEXT NOT NULL,
  ativo TINYINT(1) DEFAULT 1
) ENGINE=InnoDB;

-- 3. Tabela de Agendamentos
CREATE TABLE agendamentos (
  id_agendamento INT AUTO_INCREMENT PRIMARY KEY,
  id_cliente INT NOT NULL,
  id_servico INT NOT NULL,
  data_preferida DATE NULL,
  observacoes TEXT NULL,
  status ENUM('pendente', 'confirmado', 'em_diagnostico', 'concluido', 'cancelado') DEFAULT 'pendente',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_agendamento_cliente
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
    ON DELETE CASCADE,
  CONSTRAINT fk_agendamento_servico
    FOREIGN KEY (id_servico) REFERENCES servicos(id_servico)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Inserção inicial dos 6 serviços da TechMec
INSERT INTO servicos (codigo, nome, descricao) VALUES
('01', 'Diagnóstico eletrônico', 'Identificamos falhas no motor e nos sistemas eletrônicos antes de recomendar o reparo.'),
('02', 'Troca de óleo e filtros', 'Trocamos o óleo e os filtros conforme as especificações do seu veículo.'),
('03', 'Freios e suspensão', 'Conferimos o desgaste dos componentes para manter a estabilidade e a segurança na direção.'),
('04', 'Revisão preventiva', 'Verificamos itens essenciais para ajudar a evitar imprevistos na estrada.'),
('05', 'Elétrica automotiva', 'Avaliamos bateria, alternador e circuitos para descobrir a origem da falha.'),
('06', 'Ar-condicionado', 'Checamos o funcionamento do sistema e indicamos a manutenção necessária.');
