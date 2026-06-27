-- Seed Data for MedCore HMS

INSERT INTO roles (name, display_name, description) VALUES
('super_admin', 'Super Admin', 'Full system access'),
('hospital_admin', 'Hospital Admin', 'Manage hospital operations'),
('doctor', 'Doctor', 'Medical professional access'),
('nurse', 'Nurse', 'Patient care access'),
('receptionist', 'Receptionist', 'Manage appointments and check-ins'),
('pharmacist', 'Pharmacist', 'Manage pharmacy inventory and dispensing'),
('lab_tech', 'Lab Technician', 'Manage laboratory tests and results'),
('accountant', 'Accountant', 'Manage billing and financial reports'),
('patient', 'Patient', 'Personal health record access');

-- Note: We'll insert an admin user via the backend seeder to handle password hashing
