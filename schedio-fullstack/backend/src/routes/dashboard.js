import express from "express";
import { authenticate } from "../middleware/auth.js";
import db from "../db.js";

const router = express.Router();

// Endpoint statistik dashboard
router.get("/stats", authenticate, async (req, res) => {
  try {
    const [tasks] = await db.query(
      "SELECT COUNT(*) as total FROM tasks WHERE user_id = ? AND status = 'done'",
      [req.user.id]
    );
    const [schedules] = await db.query(
      "SELECT COUNT(*) as total FROM schedules WHERE user_id = ? AND status = 'pending'",
      [req.user.id]
    );
    const [activities] = await db.query(
      "SELECT COUNT(*) as total FROM activities WHERE user_id = ?",
      [req.user.id]
    );
    const [documents] = await db.query(
      "SELECT COUNT(*) as total FROM documents WHERE user_id = ?",
      [req.user.id]
    );

    res.json({
      tasks: tasks[0].total,
      schedules: schedules[0].total,
      activities: activities[0].total,
      documents: documents[0].total,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal ambil statistik" });
  }
});
// Get stats + deadline mepet
router.get("/stats", authenticate, async (req, res) => {
  try {
    const userId = req.user.id;

    // Ambil jumlah data
    const [[counts]] = await db.query(
      `
      SELECT
        (SELECT COUNT(*) FROM tasks WHERE user_id = ?) AS tasks,
        (SELECT COUNT(*) FROM schedules) AS schedules,
        (SELECT COUNT(*) FROM activities) AS activities,
        (SELECT COUNT(*) FROM documents WHERE user_id = ?) AS documents
      `,
      [userId, userId]
    );

    // Cari deadline terdekat (status belum done)
    const [nearest] = await db.query(
      `
      SELECT id, title, description, due_date, status
      FROM tasks
      WHERE user_id = ? AND status != 'done' AND due_date IS NOT NULL
      ORDER BY due_date ASC
      LIMIT 1
      `,
      [userId]
    );

    res.json({
      ...counts,
      deadline: nearest.length > 0 ? nearest[0] : null,
    });
  } catch (err) {
    console.error("Gagal ambil stats:", err);
    res.status(500).json({ message: "Gagal ambil stats" });
  }
});
export default router;
