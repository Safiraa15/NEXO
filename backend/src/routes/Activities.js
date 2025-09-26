import express from "express";
import pool from "../config/db.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// GET /api/activities
router.get("/", authMiddleware, async (req, res) => {
  try {
    const [tasks] = await pool.query(
      "SELECT id, nama, deadline, status FROM tasks WHERE deadline IS NOT NULL"
    );

    const [schedules] = await pool.query(
      "SELECT id, nama, tanggal FROM schedules WHERE tanggal IS NOT NULL"
    );

    const now = new Date();

    const soonTasks = tasks.filter(
      (t) => new Date(t.deadline) - now < 3 * 24 * 60 * 60 * 1000
    );

    const soonSchedules = schedules.filter(
      (s) => new Date(s.tanggal) - now < 2 * 24 * 60 * 60 * 1000
    );

    const activities = [
      ...soonTasks.map((t) => ({
        id: `task-${t.id}`,
        jenis: "Proyek",
        nama: t.nama,
        tanggal: t.deadline,
        status: t.status,
      })),
      ...soonSchedules.map((s) => ({
        id: `schedule-${s.id}`,
        jenis: "Jadwal",
        nama: s.nama,
        tanggal: s.tanggal,
        status: "Terjadwal",
      })),
    ];

    res.json(activities);
  } catch (err) {
    console.error("Gagal ambil activities:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
