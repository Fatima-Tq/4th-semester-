const { User, Role, Doctor } = require('./src/models');
const sequelize = require('./src/config/database');

async function check() {
  try {
    await sequelize.authenticate();
    const count = await Doctor.count();
    const doctors = await Doctor.findAll({ include: [{ model: User, as: 'user' }] });
    
    console.log(`\n--- DATABASE STATUS ---`);
    console.log(`Doctors count: ${count}`);
    doctors.forEach(d => {
      console.log(`- Doctor ID: ${d.id}, Email: ${d.user?.email}, Specialization: ${d.specialization}`);
    });
    console.log(`-----------------------\n`);
    
    if (count === 0) {
      console.log('No doctors found. Please run: node seedAll.js');
    }
  } catch (err) {
    console.error('Error:', err.message);
  }
  process.exit();
}

check();
