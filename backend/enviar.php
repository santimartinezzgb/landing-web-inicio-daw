<?php

// Cabeceras HTTP
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// Manejar preflight CORS
if ($method === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Validar que el método sea POST
if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'API de contacto activa. Este endpoint solo acepta peticiones POST.'
    ]);
    exit;
}

require_once __DIR__ . '/db.php';

use MongoDB\BSON\UTCDateTime;

try {
    // 1. Obtener datos (JSON o form-data / x-www-form-urlencoded)
    $inputRaw = file_get_contents('php://input');
    $data = json_decode($inputRaw, true);

    if (!$data || !is_array($data)) {
        $data = $_POST;
    }

    $nombre  = isset($data['nombre']) ? trim((string)$data['nombre']) : '';
    $email   = isset($data['email']) ? trim((string)$data['email']) : '';
    $mensaje = isset($data['mensaje']) ? trim((string)$data['mensaje']) : '';

    // 2. Validaciones básicas
    $errores = [];

    if (empty($nombre)) {
        $errores[] = 'El campo nombre es obligatorio.';
    } elseif (mb_strlen($nombre) > 100) {
        $errores[] = 'El nombre no debe superar los 100 caracteres.';
    }

    if (empty($email)) {
        $errores[] = 'El campo correo electrónico es obligatorio.';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errores[] = 'El formato del correo electrónico no es válido.';
    }

    if (empty($mensaje)) {
        $errores[] = 'El campo mensaje es obligatorio.';
    } elseif (mb_strlen($mensaje) > 2000) {
        $errores[] = 'El mensaje no debe superar los 2000 caracteres.';
    }

    if (!empty($errores)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => implode(' ', $errores),
            'errors'  => $errores
        ]);
        exit;
    }

    // 3. Preparar documento para MongoDB
    $coleccion = getMongoCollection();

    $documento = [
        'nombre'    => htmlspecialchars($nombre, ENT_QUOTES, 'UTF-8'),
        'email'     => strtolower($email),
        'mensaje'   => htmlspecialchars($mensaje, ENT_QUOTES, 'UTF-8'),
        'fecha'     => new UTCDateTime(),
        'userAgent' => $_SERVER['HTTP_USER_AGENT'] ?? 'Desconocido',
        'ip'        => $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1'
    ];

    // 4. Insertar documento
    $resultado = $coleccion->insertOne($documento);

    if ($resultado->getInsertedCount() === 1) {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => '¡Solicitud recibida con éxito! Nos pondremos en contacto contigo pronto.',
            'id'      => (string)$resultado->getInsertedId()
        ]);
    } else {
        throw new Exception('No se pudo insertar el registro en la base de datos.');
    }

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error interno al procesar la solicitud. Por favor, inténtalo más tarde.',
        'debug'   => $e->getMessage()
    ]);
}
