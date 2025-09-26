import express from "express";
import pool from "../db.js"; // mysql2/promise
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

/**
 * === Ambil semua schedules ===
 */
router.get("/", authenticate, async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, content, note, date, day_of_week, status, created_at FROM schedules ORDER BY date ASC"
    );
    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetch schedules:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * === Tambah schedule ===
 */
router.post("/", authenticate, async (req, res) => {
  try {
    const { content, note, date, status } = req.body;

    if (!content || !date) {
      return res.status(400).json({ error: "Content & date wajib diisi" });
    }

    const [result] = await pool.query(
      "INSERT INTO schedules (content, note, date, status) VALUES (?, ?, ?, ?)",
      [content, note || null, date, status || "todo"]
    );

    // Ambil data schedule yang baru dibuat (biar day_of_week ikut keluar)
    const [rows] = await pool.query(
      "SELECT id, content, note, date, day_of_week, status, created_at FROM schedules WHERE id = ?",
      [result.insertId]
    );

    res.json(rows[0]);
  } catch (err) {
    console.error("❌ Error add schedule:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * === Update schedule ===
 */
router.put("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { content, note, date, status } = req.body;

    await pool.query(
      "UPDATE schedules SET content=?, note=?, date=?, status=? WHERE id=?",
      [content, note, date, status, id]
    );

    const [rows] = await pool.query(
      "SELECT id, content, note, date, day_of_week, status, created_at FROM schedules WHERE id=?",
      [id]
    );

    res.json(rows[0]);
  } catch (err) {
    console.error("❌ Error update schedule:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * === Hapus schedule ===
 */
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM schedules WHERE id=?", [id]);
    res.json({ success: true, message: "Schedule deleted" });
  } catch (err) {
    console.error("❌ Error delete schedule:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * === Update status aja (move task) ===
 */
router.patch("/:id/status", authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["todo", "inprogress", "done"].includes(status)) {
      return res.status(400).json({ error: "Status tidak valid" });
    }

    await pool.query("UPDATE schedules SET status=? WHERE id=?", [status, id]);

    const [rows] = await pool.query(
      "SELECT id, content, note, date, day_of_week, status, created_at FROM schedules WHERE id=?",
      [id]
    );

    res.json(rows[0]);
  } catch (err) {
    console.error("❌ Error update status:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
