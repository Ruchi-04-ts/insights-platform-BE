import sql from "mssql";
import dotenv from "dotenv";

dotenv.config();

console.log("DB_SERVER:", process.env.DB_SERVER);
console.log("DB_DATABASE:", process.env.DB_DATABASE);
console.log("DB_USER:", process.env.DB_USER);

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT || 1433),

  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  },

  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

let pool;

export const getPool = async () => {
  if (!pool) {
    pool = await sql.connect(dbConfig);
    console.log("SQL Server connected successfully");
  }

  return pool;
};

export { sql };