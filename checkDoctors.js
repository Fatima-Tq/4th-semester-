const { Doctor, User } = require('./backend/src/models');

async function checkDoctors() {
  try {
    const doctors = await Doctor.findAll({ include: [{ model: User, as: 'user' }] });
    console.log("TOTAL DOCTORS IN DB:", doctors.length);
    doctors.forEach(doc => {
      console.log(`ID: ${doc.id} | Email: ${doc.user?.email} | Specialization: ${doc.specialization}`);
    });
  } catch (error) {
    console.error("Error checking doctors:", error);
  } finally {
    process.exit();
  }
}

checkDoctors();
