import { getPool, sql } from "../config/db.js";

export const findUserByEmail = async (email) => {
  const pool = await getPool();

  const result = await pool
    .request()
    .input("email", sql.VarChar(255), email)
    .query(`
      SELECT id, name, email, password
      FROM users
      WHERE email = @email
    `);

  return result.recordset[0] || null;
};

export const createUser = async (name, email, password) => {
  const pool = await getPool();

  const result = await pool
    .request()
    .input("name", sql.VarChar(100), name)
    .input("email", sql.VarChar(255), email)
    .input("password", sql.VarChar(255), password)
    .query(`
      INSERT INTO users (name, email, password)
      OUTPUT INSERTED.id, INSERTED.name, INSERTED.email
      VALUES (@name, @email, @password)
    `);

  return result.recordset[0];
};