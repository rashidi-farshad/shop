import pool from "../../config/db.js";

export const isUserExists = async (email, phone) => {
  const { rows } = await pool.query(
    `SELECT EXISTS (
            SELECT 1 FROM users WHERE email = $1 OR phone = $2
        ) AS exists`,
    [email, phone],
  );

  return rows[0].exists;
};

export const create = async ({
  firstName,
  lastName,
  email,
  password,
  phone,
}) => {
  const { rows } = await pool.query(
    `INSERT INTO users (first_name, last_name,email,password_hash,phone) VALUES ($1,$2,$3,$4,$5) RETURNING id, first_name,last_name,email,phone`,
    [firstName, lastName, email, password, phone],
  );
  return rows[0];
};

export const saveRefreshToken = async (userId, refreshToknHash, expiresAt) => {
  const { rows } = await pool.query(
    `INSERT INTO refresh_tokens (user_id, token_hash, expires_at) VALUES ($1,$2,$3) RETURNING *`,
    [userId, refreshToknHash, expiresAt],
  );
  return rows[0];
};
