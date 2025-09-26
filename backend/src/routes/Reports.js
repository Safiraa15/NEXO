import express from "express";
import db from "../db.js"; // koneksi MySQL/MariaDB
const router = express.Router();

// GET semua data untuk Reports
router.get("/", async (req, res) => {
  try {
    // Ambil semua tasks
    const [tasks] = await db.query("SELECT * FROM tasks ORDER BY id ASC");

    // Ambil semua schedules
    const [schedules] = await db.query("SELECT * FROM schedules ORDER BY id ASC");

    // Ambil semua activities (opsional, jika ingin digabung)
    const [activities] = await db.query("SELECT * FROM activities ORDER BY created_at DESC");

    res.json({
      tasks,
      schedules,
      activities, // bisa dipakai untuk Aktivitas Terbaru
    });
  } catch (err) {
    console.error("❌ Error mengambil data Reports:", err);
    res.status(500).json({ message: "Gagal mengambil data Reports", error: err.message });
  }
});

export default router;
