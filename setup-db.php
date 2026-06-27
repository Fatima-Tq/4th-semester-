<?php
require_once __DIR__ . '/db.php';

try {
    $db = getDB();
    
    // Read schema and seed files
    $schema = file_get_contents(__DIR__ . '/database/schema.sql');
    $seed = file_get_contents(__DIR__ . '/database/seed.sql');

    // Remove DELIMITER and routines if any, to prevent PDO issues
    // Just execute direct queries
    $db->exec($schema);
    echo "✅ Schema created successfully.<br>";
    
    // For seed data, we might need to hash passwords if seed.sql contains plain text
    // Let's check if seed.sql has users with hashes
    $db->exec($seed);
    echo "✅ Seed data inserted successfully.<br>";

    // Now, let's make sure we have an admin user with a known password.
    // Password: password123
    $hash = password_hash('password123', PASSWORD_BCRYPT);
    $admin_id = '00000000-0000-0000-0000-000000000001';
    
    // Make sure role 'admin' exists
    $db->exec("INSERT IGNORE INTO roles (id, name, display_name) VALUES (1, 'admin', 'Administrator'), (2, 'doctor', 'Doctor'), (3, 'nurse', 'Nurse')");
    
    // Insert admin
    $stmt = $db->prepare("INSERT IGNORE INTO users (id, email, password_hash, role_id, is_active) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$admin_id, 'admin@medcore.health', $hash, 1, 1]);
    
    $stmtProfile = $db->prepare("INSERT IGNORE INTO user_profiles (user_id, first_name, last_name) VALUES (?, ?, ?)");
    $stmtProfile->execute([$admin_id, 'System', 'Admin']);
    
    // Insert doctor
    $doc_id = '00000000-0000-0000-0000-000000000002';
    $stmt->execute([$doc_id, 'doctor@medcore.health', $hash, 2, 1]);
    $stmtProfile->execute([$doc_id, 'Sarah', 'Ahmed']);
    $stmtDoc = $db->prepare("INSERT IGNORE INTO doctors (id, user_id, specialization, license_number) VALUES (?, ?, ?, ?)");
    $stmtDoc->execute([$doc_id, $doc_id, 'Cardiology', 'LIC-12345']);

    echo "✅ Default users created.<br>";
    echo "<b>Admin:</b> admin@medcore.health / password123<br>";
    echo "<b>Doctor:</b> doctor@medcore.health / password123<br>";
    
    echo "<br><a href='index.php'>Go to Login</a>";

} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage();
}
