<?php

/**
 * Carga de variables de entorno desde el archivo .env
 */
function loadEnv($path = __DIR__ . '/../.env') {
    if (!file_exists($path)) {
        return;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        $line = trim($line);
        // Omitir comentarios
        if (empty($line) || str_starts_with($line, '#')) {
            continue;
        }

        // Separar clave y valor
        $parts = explode('=', $line, 2);
        if (count($parts) === 2) {
            $key = trim($parts[0]);
            $val = trim($parts[1]);
            // Quitar comillas si las tuviese
            $val = trim($val, "\"'");

            if (!empty($key)) {
                putenv("{$key}={$val}");
                $_ENV[$key] = $val;
                $_SERVER[$key] = $val;
            }
        }
    }
}

// Cargar variables de entorno
loadEnv();

return [
    'mongo_uri'  => getenv('URI_MONGODB') ?: 'mongodb://localhost:27017',
    'db_name'    => getenv('DB_NAME') ?: 'landingdb',
    'collection' => getenv('COLLECTION_NAME') ?: 'contactos',
];
