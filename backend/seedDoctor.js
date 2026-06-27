const sequelize = require('./src/config/database');
const { User, Role, Doctor } = require('./src/models');
const bcrypt = require('bcryptjs');

async function seedDoctor() {
  try {
    await sequelize.authenticate();
    
    // 1. Ensure Role exists
    let docRole = await Role.findOne({ where: { name: 'doctor' } });
    if (!docRole) {
      docRole = await Role.create({ name: 'doctor', display_name: 'Doctor' });
    }

    // 2. Create/Update User
    const email = 'doctor@medcore.health';
    const password = 'Doctor@123';
    
    let user = await User.findOne({ where: { email } });
    if (user) {
      user.password_hash = password;
      user.role_id = docRole.id;
      await user.save();
      console.log('✅ Updated existing doctor user.');
    } else {
      user = await User.create({
        email,
        password_hash: password,
        role_id: docRole.id,
        is_active: true
      });
      console.log('✅ Created new doctor user.');
    }

    // 3. Ensure Doctor Profile exists
    const existingProfile = await Doctor.findOne({ where: { user_id: user.id } });
    if (!existingProfile) {
      await Doctor.create({
        user_id: user.id,
        specialization: 'General Medicine',
        license_number: 'DOC-12345',
        consultation_fee: 50.00
      });
      console.log('✅ Created doctor profile.');
    }

    console.log('\n--- Doctor Credentials ---');
    console.log(`Email:    ${email}`);
    console.log(`Password: ${password}`);
    console.log('--------------------------');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedDoctor();
