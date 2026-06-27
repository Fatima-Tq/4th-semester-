<?php
/**
 * MedCore HMS — Logout API
 * Destroys the session and redirects to login.
 */
session_start();
$_SESSION = [];
session_destroy();

// If AJAX request, return JSON
if (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && 
    strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest') {
    header('Content-Type: application/json');
    echo json_encode(['success' => true, 'message' => 'Logged out']);
    exit;
}

// Otherwise redirect
header('Location: ../index.php');
exit;
