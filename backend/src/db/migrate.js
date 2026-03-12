const fs = require('fs');
const path = require('path');
const pool = require('../config/db');

const runMigration = async () => {
  try {
    const sql = fs.readFileSync(
      path.join(__dirname, 'migrations/init.sql'),
      'utf-8'
    );
    await pool.query(sql);
    console.log('✅ Migration successful — all tables created');
    process.exit(0);
  } catch (err) {
    console.error('❌ Migration failed:', err.message);
    process.exit(1);
  }
};

runMigration();
