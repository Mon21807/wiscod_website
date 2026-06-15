<?php
// =============================================
//  db.php — Database Connection
// =============================================

define('DB_HOST', 'localhost');
define('DB_USER', 'root');        // apna MySQL username
define('DB_PASS', '');            // apna MySQL password
define('DB_NAME', 'wiscod_db');   // apna database name

function getDB() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($conn->connect_error) {
        http_response_code(500);
        die(json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]));
    }
    $conn->set_charset('utf8mb4');
    return $conn;
}
?>