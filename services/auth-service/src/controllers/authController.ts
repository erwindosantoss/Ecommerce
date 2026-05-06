import { Request, Response } from "express";
import { pool } from "../db";

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "User tidak ditemukan" });
    }

    const user = result.rows[0];

    if (user.password !== password) {
      return res.status(400).json({ message: "Password salah" });
    }

    return res.json({
      token: "dummy-token", 
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

export const register = async (req: Request, res: Response) => {
  const { username, email, password } = req.body;

  try {
    // cek email sudah ada atau belum
    const check = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (check.rows.length > 0) {
      return res.status(400).json({ message: "Email sudah digunakan" });
    }

    // insert user baru
    const result = await pool.query(
      "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *",
      [username, email, password]
    );

    return res.json({
      message: "Register berhasil",
      user: result.rows[0],
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

export const updateProfile = async (req: Request, res: Response) => {
  const { id, username, email, password } = req.body;

  try {
    const result = await pool.query(
      "UPDATE users SET username = $1, email = $2, password = $3 WHERE id = $4 RETURNING *",
      [username, email, password, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Gagal update profile" });
  }
};