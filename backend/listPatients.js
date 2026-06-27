const { Patient } = require('./src/models');
const sequelize = require('./src/config/database');

async function list() {
  try {
    await sequelize.authenticate();
    const patients = await Patient.findAll();
    console.log('\n--- PATIENTS IN DATABASE ---');
    if (patients.length === 0) {
      console.log('No patients found! Please add one on the Patients page.');
    } else {
      patients.forEach(p => console.log(`ID: ${p.patient_id}`));
    }
    console.log('---------------------------\n');
  } catch (err) {
    console.error(err.message);
  }
  process.exit();
}

list();
