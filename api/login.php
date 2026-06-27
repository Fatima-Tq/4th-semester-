<?php
/**
 * MedCore HMS — Login API
 * 
 * POST /api/login.php
 * Body: { email, password, role }
 * 
 * Validates credentials against the database and starts a PHP session.
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/../db.php';

// Parse JSON body
$input = json_decode(file_get_contents('php://input'), true);
$email    = trim($input['email'] ?? '');
$password = $input['password'] ?? '';
$role     = $input['role'] ?? 'doctor';

// Validation
if (empty($email) || empty($password)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Email and password are required']);
    exit;
}

try {
    $db = getDB();

    // Map admin role to super_admin for database matching
    $db_role = ($role === 'admin') ? 'super_admin' : $role;

    // Fetch user with role
    $stmt = $db->prepare("
        SELECT u.id, u.email, u.password_hash, u.is_active, r.name as role_name,
               COALESCE(up.first_name, '') as first_name, 
               COALESCE(up.last_name, '') as last_name
        FROM users u
        JOIN roles r ON u.role_id = r.id
        LEFT JOIN user_profiles up ON u.id = up.user_id
        WHERE u.email = :email 
          AND r.name = :role
          AND u.deleted_at IS NULL
        LIMIT 1
    ");
    $stmt->execute(['email' => $email, 'role' => $db_role]);
    $user = $stmt->fetch();

    if (!$user) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Invalid email or role. Please check your credentials.']);
        exit;
    }

    // Verify password (bcrypt)
    if (!password_verify($password, $user['password_hash'])) {
        http_response_code(401);
        echo json_encode(['success' => false, 'message' => 'Invalid password. Please try again.']);
        exit;
    }

    if (!$user['is_active']) {
        http_response_code(403);
        echo json_encode(['success' => false, 'message' => 'Account is deactivated. Contact administrator.']);
        exit;
    }

    // Update last_login
    $db->prepare("UPDATE users SET last_login = NOW() WHERE id = :id")
       ->execute(['id' => $user['id']]);

    // Start session
    session_start();
    $_SESSION['user_id']   = $user['id'];
    $_SESSION['email']     = $user['email'];
    $_SESSION['role']      = $user['role_name'];
    $_SESSION['full_name'] = trim($user['first_name'] . ' ' . $user['last_name']);
    $_SESSION['logged_in'] = true;

    echo json_encode([
        'success'  => true,
        'message'  => 'Login successful!',
        'redirect' => 'dashboard.php',
        'user'     => [
            'id'    => $user['id'],
            'email' => $user['email'],
            'role'  => $user['role_name'],
            'name'  => $_SESSION['full_name'],
        ]
    ]);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Server error: ' . $e->getMessage()]);
}
