import express from "express";
import db from "../config/db.js"; // sesuaikan koneksi DB
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Ambil notifikasi tugas & jadwal hari ini
router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id; // dari verifyToken
    const today = new Date();
    today.setHours(0,0,0,0);
    const todayStr = today.toISOString().split("T")[0];

    // Ambil username
    const [user] = await db.query("SELECT username FROM users WHERE id = ?", [userId]);

    // Ambil tugas hari ini
    const [tasks] = await db.query(
      "SELECT nama, deadline, status FROM tasks WHERE user_id = ? AND DATE(deadline) = ?",
      [userId, todayStr]
    );

    // Ambil jadwal hari ini
    const [schedules] = await db.query(
      "SELECT nama, tanggal FROM schedules WHERE user_id = ? AND DATE(tanggal) = ?",
      [userId, todayStr]
    );

    const notifications = [
      ...tasks.map(t => ({
        jenis: "Proyek",
        nama: t.nama,
        tanggal: t.deadline,
        status: t.status === "done" ? "Selesai" : "Belum Selesai",
        username: user[0].username
      })),
      ...schedules.map(s => ({
        jenis: "Jadwal",
        nama: s.nama,
        tanggal: s.tanggal,
        status: "Terjadwal",
        username: user[0].username
      }))
    ];

    res.json(notifications);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal ambil notifikasi", error: err.message });
  }
});

export default router;
