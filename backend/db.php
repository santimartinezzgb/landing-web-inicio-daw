<?php

require_once __DIR__ . '/../vendor/autoload.php';
$config = require __DIR__ . '/config.php';

use MongoDB\Client;

/**
 * Retorna la colección de MongoDB configurada
 * 
 * @return MongoDB\Collection
 * @throws Exception
 */
function getMongoCollection() {
    global $config;

    $uri = $config['mongo_uri'];
    $dbName = $config['db_name'];
    $collectionName = $config['collection'];

    if (empty($uri)) {
        throw new Exception("La variable URI_MONGODB no está configurada en .env");
    }

    $client = new Client($uri);
    return $client->selectCollection($dbName, $collectionName);
}
