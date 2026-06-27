const sequelize = require('./src/config/database');
const { User, Role } = require('./src/models');
const bcrypt = require('bcryptjs');

async function forceSeed() {
  try {
    await sequelize.authenticate();
    
    // 1. Ensure Roles
    const roles = [
      { name: 'super_admin', display_name: 'Super Admin' },
      { name: 'doctor', display_name: 'Doctor' },
      { name: 'admin', display_name: 'Admin' }
    ];
    for (const r of roles) {
      await Role.findOrCreate({ where: { name: r.name }, defaults: r });
    }

    const adminRole = await Role.findOne({ where: { name: 'super_admin' } });

    // 2. Force update or create the user
    const email = 'admin@medcore.health';
    const password = 'Admin@123';
    
    const existingUser = await User.findOne({ where: { email } });
    
    if (existingUser) {
      existingUser.password_hash = password; // Hook will re-hash
      existingUser.role_id = adminRole.id;
      existingUser.is_active = true;
      await existingUser.save();
      console.log('✅ Updated existing admin password to: Admin@123');
    } else {
      await User.create({
        email,
        password_hash: password,
        role_id: adminRole.id,
        is_active: true,
        email_verified: true
      });
      console.log('✅ Created new admin: admin@medcore.health / Admin@123');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

forceSeed();
