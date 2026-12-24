<?php

loadEnv('c:\\inetpub\\secrets\\PO\\.env');
$portalPATH = getenv('PORTAL_PATH');

session_start();
ini_set('memory_limit', '2048M');
set_time_limit(0);

error_reporting(32767);

date_default_timezone_set('Europe/Lisbon');
$DEBUG = 0;

//Dados do Servidor
$DB_SERVER = "localhost";
$DB_USER   = getenv('DB_USER');
$DB_PASS   = getenv('DB_PASS');
$DB_NAME   = "advPortal";

include 'adodb5/adodb.inc.php';
$db = ADOnewConnection('mssqlnative');
$db->setConnectionParameter('characterSet','UTF-8');
$db->debug=false;
$db->connect($DB_SERVER,$DB_USER,$DB_PASS,$DB_NAME);

function loadEnv($filePath) {
    if (file_exists($filePath)) {
        $lines = file($filePath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            if (strpos(trim($line), '#') === 0) {
                continue;
            }
            list($key, $value) = explode('=', $line, 2);
            $key = trim($key);
            $value = trim($value);
            putenv("$key=$value");
            $_ENV[$key] = $value;
        }
    }
}


?>