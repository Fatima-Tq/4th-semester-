const bcrypt = require('bcryptjs');
const sequelize = require('./src/config/database');
const { User, Role, Doctor } = require('./src/models');

async function seedAll() {
  try {
    await sequelize.authenticate();
    
    const roles = [
      { name: 'super_admin', display_name: 'Super Admin' },
      { name: 'doctor', display_name: 'Doctor' },
      { name: 'nurse', display_name: 'Nurse' },
      { name: 'receptionist', display_name: 'Receptionist' }
    ];

    for (const r of roles) {
      await Role.findOrCreate({ where: { name: r.name }, defaults: { display_name: r.display_name } });
    }

    const accounts = [
      { email: 'admin@medcore.health', pass: 'Admin@123', role: 'super_admin' },
      { email: 'doctor@medcore.health', pass: 'Doctor@123', role: 'doctor' },
      { email: 'nurse@medcore.health', pass: 'Nurse@123', role: 'nurse' }
    ];

    for (const acc of accounts) {
      const role = await Role.findOne({ where: { name: acc.role } });
      
      // Delete existing to avoid double-hashing
      await User.destroy({ where: { email: acc.email }, force: true });
      
      const user = await User.create({
        email: acc.email,
        password_hash: acc.pass, // Model hook will hash this
        role_id: role.id,
        is_active: true,
        email_verified: true
      });

      // If it's a doctor, we MUST create a Doctor profile so they show up in lists
      if (acc.role === 'doctor') {
        await Doctor.create({
          user_id: user.id,
          specialization: 'Cardiology',
          license_number: 'DOC-SEED-001',
          consultation_fee: 100
        });
      }

      console.log(`✅ Ready: ${acc.email} / ${acc.pass}`);
    }

  } catch (err) {
    console.error('❌ Seeding error:', err.message);
  }
  process.exit();
}

seedAll();
