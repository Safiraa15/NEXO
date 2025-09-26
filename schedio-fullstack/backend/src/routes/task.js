import express from "express";
import db from "../db.js"; // pastikan sudah bikin koneksi db
const router = express.Router();

// === Get semua tasks ===
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM tasks ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gagal ambil data tasks" });
  }
});

// === Tambah task (default todo) ===
router.post("/", async (req, res) => {
  const { title, deadline, notes, team } = req.body;
  try {
    const [result] = await db.query(
      "INSERT INTO tasks (title, deadline, notes, team, status, progress) VALUES (?, ?, ?, ?, 'todo', 0)",
      [title, deadline || null, notes || null, team]
    );
    res.json({ id: result.insertId, message: "Task berhasil ditambahkan" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gagal tambah task" });
  }
});

// === Update task (edit project) ===
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { title, deadline, notes, team } = req.body;

  try {
    await db.query(
      "UPDATE tasks SET title = ?, deadline = ?, notes = ?, team = ? WHERE id = ?",
      [title, deadline || null, notes || null, team, id]
    );
    res.json({ message: "Task berhasil diperbarui" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gagal update task" });
  }
});

// === Update status ===
router.put("/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!["todo", "in_progress", "done"].includes(status)) {
    return res.status(400).json({ error: "Status tidak valid" });
  }

  try {
    await db.query("UPDATE tasks SET status = ? WHERE id = ?", [status, id]);
    res.json({ message: "Status berhasil diperbarui" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gagal update status" });
  }
});

// === Update progress ===
router.put("/:id/progress", async (req, res) => {
  const { id } = req.params;
  const { progress } = req.body;

  if (progress < 0 || progress > 100) {
    return res.status(400).json({ error: "Progress harus 0-100" });
  }

  try {
    await db.query("UPDATE tasks SET progress = ? WHERE id = ?", [progress, id]);
    res.json({ message: "Progress berhasil diperbarui" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gagal update progress" });
  }
});

// === Hapus task ===
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM tasks WHERE id = ?", [id]);
    res.json({ message: "Task berhasil dihapus" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gagal hapus task" });
  }
});

export default router;
