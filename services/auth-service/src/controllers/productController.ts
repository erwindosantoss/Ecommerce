import { Request, Response } from "express";
import { pool } from "../db";

export const getProducts = async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Gagal ambil produk" });
  }
};