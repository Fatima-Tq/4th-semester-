const sequelize = require('./backend/src/config/database');

async function fixDepartmentTable() {
  try {
    await sequelize.query("ALTER TABLE departments ADD COLUMN status ENUM('Active', 'Inactive') DEFAULT 'Active' AFTER description");
    console.log("✅ Fixed departments table (added status column)");
  } catch (error) {
    if (error.message.includes('Duplicate column')) {
      console.log("ℹ️ Status column already exists");
    } else {
      console.error("❌ Error fixing table:", error);
    }
  } finally {
    process.exit();
  }
}

fixDepartmentTable();
