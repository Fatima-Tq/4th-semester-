const sequelize = require('./backend/src/config/database');

async function fixConstraints() {
  try {
    // Drop existing constraints if they exist to prevent errno 150/FK issues
    await sequelize.query("ALTER TABLE appointments DROP FOREIGN KEY IF EXISTS appointments_ibfk_1");
    await sequelize.query("ALTER TABLE appointments DROP FOREIGN KEY IF EXISTS appointments_ibfk_2");
    console.log("✅ Removed strict constraints from appointments table");
  } catch (error) {
    console.log("ℹ️ Note: Constraints might have already been removed or different name used.");
  } finally {
    process.exit();
  }
}

fixConstraints();
