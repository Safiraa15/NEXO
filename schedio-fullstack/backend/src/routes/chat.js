import express from "express";
import pool from "../db.js";
import { authenticate as authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// GET semua chat user (1:1 + broadcast)
router.get("/:userId", authMiddleware, async (req, res) => {
  const userId = req.params.userId;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM chat WHERE receiverId = ? OR receiverId = 'all' OR senderId = ? ORDER BY created_at ASC",
      [userId, userId]
    );
    res.json(rows);
  } catch (err) {
    console.error("Gagal ambil chat:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST chat (1:1 atau broadcast)
router.post("/", authMiddleware, async (req, res) => {
  const { senderId, receiverId, message } = req.body;

  if (!senderId || !receiverId || !message) {
    return res.status(400).json({ message: "Lengkapi semua field!" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO chat (senderId, receiverId, message, created_at) VALUES (?, ?, ?, NOW())",
      [senderId, receiverId, message]
    );

    const [rows] = await pool.query(
      "SELECT * FROM chat WHERE id = ?",
      [result.insertId]
    );

    res.json(rows[0]);
  } catch (err) {
    console.error("Gagal kirim chat:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE chat (hanya pengirim)
router.delete("/:id", authMiddleware, async (req, res) => {
  const chatId = req.params.id;
  const userId = req.user.id; // asumsikan authMiddleware menaruh user di req.user

  try {
    // Cek apakah user adalah pengirim pesan
    const [rows] = await pool.query(
      "SELECT * FROM chat WHERE id = ? AND senderId = ?",
      [chatId, userId]
    );

    if (rows.length === 0) {
      return res.status(403).json({ message: "Tidak bisa menghapus pesan ini" });
    }

    // Hapus pesan
    await pool.query("DELETE FROM chat WHERE id = ?", [chatId]);
    res.json({ message: "Pesan berhasil dihapus", id: chatId });
  } catch (err) {
    console.error("Gagal hapus chat:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
