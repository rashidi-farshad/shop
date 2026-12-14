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

export const saveRefreshToken = async (userId, refreshTokenHash, expiresAt) => {
  const { rows } = await pool.query(
    `INSERT INTO refresh_tokens (user_id, token_hash, expires_at)
     VALUES ($1, $2, $3)
     ON CONFLICT (user_id)
     DO UPDATE SET
       token_hash = EXCLUDED.token_hash,
       expires_at = EXCLUDED.expires_at
     RETURNING *`,
    [userId, refreshTokenHash, expiresAt],
  );

  return rows[0];
};

export const findUserByEmailOrPhone = async (identifier) => {
  const { rows } = await pool.query(
    `SELECT * FROM users
     WHERE email = $1 OR phone = $1`,
    [identifier],
  );
  return rows[0];
};

export const getUserById = async (userId) => {
  const { rows } = await pool.query(
    `SELECT id, first_name, last_name, email, phone, role
     FROM users
     WHERE id = $1
`,
    [userId],
  );
  return rows[0];
};

export const findRefreshToken = async (userId) => {
  const { rows } = await pool.query(
    `SELECT token_hash , expires_at
     FROM refresh_tokens
     WHERE user_id = $1`,
    [userId],
  );
  return rows[0];
};

export const deleteRefreshToken = async (userId) => {
  const { rows } = await pool.query(
    `DELETE FROM refresh_tokens
     WHERE user_id = $1`,
    [userId],
  );
  return rows[0];
};
