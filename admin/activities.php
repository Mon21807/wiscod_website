<?php
// =============================================
//  api/activities.php — Fetch Activities from DB
//  Place this file in: your-project/api/activities.php
// =============================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Include db.php (adjust path if needed)
require_once 'db.php';

try {
    $db = getDB();
    
    $result = $db->query(
        "SELECT `id`, `title`, `date`, `badge`, `description`, `highlights`, `icon`, `image1`, `image2`, `image3`
         FROM `activities`
         ORDER BY `created_at` DESC"
    );
    
    if (!$result) {
        throw new Exception($db->error);
    }
    
    $activities = [];
    while ($row = $result->fetch_assoc()) {
        $activities[] = $row;
    }
    
    $db->close();
    
    echo json_encode(['success' => true, 'data' => $activities]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
