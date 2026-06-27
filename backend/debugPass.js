const sequelize = require('./src/config/database');
const { User, Role, Doctor } = require('./src/models');

async function repair() {
  try {
    await sequelize.authenticate();
    console.log('Connected to DB...');

    const [docRole] = await Role.findOrCreate({ where: { name: 'doctor' }, defaults: { display_name: 'Doctor' } });
    
    const email = 'doctor@medcore.health';
    const password = 'Doctor@123';

    // Delete user if exists to start fresh and avoid double-hashing confusion
    await User.destroy({ where: { email }, force: true });
    
    const user = await User.create({
      email,
      password_hash: password, // Let the model hook hash it
      role_id: docRole.id,
      is_active: true,
      email_verified: true
    });

    await Doctor.findOrCreate({
      where: { user_id: user.id },
      defaults: { specialization: 'General Medicine', license_number: 'REPAIR-999', consultation_fee: 50 }
    });

    console.log('✅ REPAIRED: doctor@medcore.health / Doctor@123');
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
  process.exit();
}

repair();
