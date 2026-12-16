<?php
header('Content-Type: application/json; charset=utf-8');
require_once 'conexao.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['sucesso' => false, 'mensagem' => 'Método não permitido.']);
    exit;
}

$nome = trim($_POST['nome'] ?? '');
$telefone = trim($_POST['telefone'] ?? '');
$servicoNome = trim($_POST['servico'] ?? '');
$veiculo = trim($_POST['veiculo'] ?? '');
$dataPreferida = !empty($_POST['data_preferida']) ? $_POST['data_preferida'] : null;
$observacoes = trim($_POST['observacoes'] ?? '');

if ($nome === '' || $telefone === '' || $servicoNome === '') {
    http_response_code(400);
    echo json_encode(['sucesso' => false, 'mensagem' => 'Preencha nome, telefone e serviço.']);
    exit;
}

try {
    $pdo->beginTransaction();

    // 1. Insere o cliente
    $stmtCliente = $pdo->prepare(
        'INSERT INTO clientes (nome, telefone, veiculo) VALUES (:nome, :telefone, :veiculo)'
    );
    $stmtCliente->execute([
        ':nome' => $nome,
        ':telefone' => $telefone,
        ':veiculo' => $veiculo !== '' ? $veiculo : null
    ]);
    $idCliente = $pdo->lastInsertId();

    // 2. Busca o ID do serviço selecionado
    $stmtServico = $pdo->prepare('SELECT id_servico FROM servicos WHERE nome = :nome LIMIT 1');
    $stmtServico->execute([':nome' => $servicoNome]);
    $servico = $stmtServico->fetch();

    if (!$servico) {
        throw new Exception('Serviço não encontrado no catálogo.');
    }

    // 3. Insere o agendamento vinculado ao cliente e ao serviço
    $stmtAgendamento = $pdo->prepare(
        'INSERT INTO agendamentos (id_cliente, id_servico, data_preferida, observacoes)
         VALUES (:id_cliente, :id_servico, :data_preferida, :observacoes)'
    );
    $stmtAgendamento->execute([
        ':id_cliente' => $idCliente,
        ':id_servico' => $servico['id_servico'],
        ':data_preferida' => $dataPreferida,
        ':observacoes' => $observacoes !== '' ? $observacoes : null
    ]);

    $idAgendamento = $pdo->lastInsertId();
    $pdo->commit();

    echo json_encode([
        'sucesso' => true,
        'mensagem' => "Agendamento #{$idAgendamento} registrado com sucesso! Em breve a TechMec entrará em contato."
    ]);
} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode([
        'sucesso' => false,
        'mensagem' => 'Erro ao salvar o agendamento: ' . $e->getMessage()
    ]);
}