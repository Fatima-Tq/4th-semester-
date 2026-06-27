const sequelize = require('./backend/src/config/database');

async function checkSchema() {
  try {
    const [results] = await sequelize.query("SHOW CREATE TABLE doctors");
    console.log("DOCTORS TABLE SCHEMA:");
    console.log(results[0]['Create Table']);
  } catch (error) {
    console.error("Error checking schema:", error);
  } finally {
    process.exit();
  }
}

checkSchema();
