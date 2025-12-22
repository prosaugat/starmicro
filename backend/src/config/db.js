// src/config/db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

let pool;

const getPool = () => {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DATABASE_HOST,
      user: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      waitForConnections: true,
      connectionLimit: 20,
      queueLimit: 0,
      connectTimeout: 15000
    });

    pool.on('error', (err) => {
      console.error("MySQL Pool Error:", err);
      if (err.code === "PROTOCOL_CONNECTION_LOST") {
        pool = null;
      }
    });
  }
  return pool;
};

const query = async (sql, params = []) => {
  const pool = getPool();
  try {
    const [rows] = await pool.execute(sql, params);
    return {
      success: true,
      data: rows
    };
  } catch (error) {
    console.error("Database Query Error:", error);
    return {
      success: false,
      error: error.message || "Database error",
      code: error.code // <-- add this
    };
  }
};

module.exports = { query };