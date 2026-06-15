<?php
// =============================================
//  activities_api.php — REST API for Activities
//  Supports: GET, POST, PUT, DELETE
// =============================================

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'db.php';

$method = $_SERVER['REQUEST_METHOD'];
$input  = json_decode(file_get_contents('php://input'), true) ?? [];

// Helper: safe response
function respond($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

// Helper: sanitize string
function clean($val) {
    return htmlspecialchars(strip_tags(trim((string)$val)), ENT_QUOTES, 'UTF-8');
}

// ── GET: Fetch all activities ────────────────
if ($method === 'GET') {
    $conn = getDB();
    $result = $conn->query("SELECT id, title, date, badge, description, highlights, icon, image1, image2, image3, created_at FROM activities ORDER BY id DESC");
    
    $activities = [];
    while ($row = $result->fetch_assoc()) {
        $row['id'] = (int)$row['id'];
        $activities[] = $row;
    }
    $conn->close();
    respond(['success' => true, 'data' => $activities]);
}

// ── POST: Add new activity ───────────────────
if ($method === 'POST') {
    $title       = clean($input['title']       ?? '');
    $date        = clean($input['date']        ?? '');
    $description = trim($input['description']  ?? '');

    if (!$title || !$date || !$description) {
        respond(['success' => false, 'message' => 'Title, Date and Description are required.'], 400);
    }

    $badge      = clean($input['badge']      ?? '');
    $highlights = clean($input['highlights'] ?? '');
    $icon       = clean($input['icon']       ?? 'fas fa-calendar-alt');
    $image1     = $input['image1'] ?? '';
    $image2     = $input['image2'] ?? '';
    $image3     = $input['image3'] ?? '';

    $conn = getDB();
    $stmt = $conn->prepare(
        "INSERT INTO activities (title, date, badge, description, highlights, icon, image1, image2, image3)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->bind_param('sssssssss', $title, $date, $badge, $description, $highlights, $icon, $image1, $image2, $image3);

    if ($stmt->execute()) {
        $newId = $conn->insert_id;
        $stmt->close();
        $conn->close();
        respond(['success' => true, 'message' => 'Activity added successfully!', 'id' => $newId], 201);
    } else {
        $err = $stmt->error;
        $stmt->close();
        $conn->close();
        respond(['success' => false, 'message' => 'Save error: ' . $err], 500);
    }
}

// ── PUT: Update existing activity ───────────
if ($method === 'PUT') {
    $id = (int)($input['id'] ?? 0);
    if (!$id) respond(['success' => false, 'message' => 'A valid ID is required.'], 400);

    $title       = clean($input['title']       ?? '');
    $date        = clean($input['date']        ?? '');
    $description = trim($input['description']  ?? '');

    if (!$title || !$date || !$description) {
        respond(['success' => false, 'message' => 'Title, Date and Description are required.'], 400);
    }

    $badge      = clean($input['badge']      ?? '');
    $highlights = clean($input['highlights'] ?? '');
    $icon       = clean($input['icon']       ?? 'fas fa-calendar-alt');
    $image1     = $input['image1'] ?? '';
    $image2     = $input['image2'] ?? '';
    $image3     = $input['image3'] ?? '';

    $conn = getDB();
    $stmt = $conn->prepare(
        "UPDATE activities SET title=?, date=?, badge=?, description=?, highlights=?, icon=?, image1=?, image2=?, image3=? WHERE id=?"
    );
    $stmt->bind_param('sssssssssi', $title, $date, $badge, $description, $highlights, $icon, $image1, $image2, $image3, $id);

    if ($stmt->execute()) {
        $affected = $stmt->affected_rows;
        $stmt->close();
        $conn->close();
        if ($affected > 0) {
            respond(['success' => true, 'message' => 'Activity updated successfully!']);
        } else {
            respond(['success' => false, 'message' => 'Activity not found or no changes were made.'], 404);
        }
    } else {
        $err = $stmt->error;
        $stmt->close();
        $conn->close();
        respond(['success' => false, 'message' => 'Update error: ' . $err], 500);
    }
}

// ── DELETE: Remove activity ──────────────────
if ($method === 'DELETE') {
    $id = (int)($input['id'] ?? $_GET['id'] ?? 0);
    if (!$id) respond(['success' => false, 'message' => 'A valid ID is required.'], 400);

    $conn = getDB();
    $stmt = $conn->prepare("DELETE FROM activities WHERE id = ?");
    $stmt->bind_param('i', $id);

    if ($stmt->execute() && $stmt->affected_rows > 0) {
        $stmt->close();
        $conn->close();
        respond(['success' => true, 'message' => 'Activity deleted successfully!']);
    } else {
        $err = $stmt->error;
        $stmt->close();
        $conn->close();
        respond(['success' => false, 'message' => 'Delete failed: ' . $err], 500);
    }
}

respond(['success' => false, 'message' => 'Invalid request method.'], 405);
?>