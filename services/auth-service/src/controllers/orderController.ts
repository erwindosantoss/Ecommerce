import { Request, Response } from "express";
import { pool } from "../db";

export const createOrder = async (req: Request, res: Response) => {
  const { userId, total } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO orders (user_id, total) VALUES ($1, $2) RETURNING *",
      [userId, total]
    );

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Gagal checkout" });
  }
};