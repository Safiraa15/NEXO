import express from "express";
import pool from "../db.js";
import multer from "multer";
import path from "path";
import fs from "fs";

const router = express.Router();

// konfigurasi multer (upload file)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "uploads";
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Get semua dokumen
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM docs ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("❌ Error get docs:", err);
    res.status(500).json({ error: "Terjadi kesalahan server" });
  }
});

// Tambah dokumen baru
router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { title, description, user_id } = req.body;
    if (!req.file) {
      return res.status(400).json({ error: "File wajib diupload" });
    }
    if (!title) {
      return res.status(400).json({ error: "Judul wajib diisi" });
    }

    const filePath = `uploads/${req.file.filename}`;

    const [result] = await pool.query(
      "INSERT INTO docs (title, description, file_path, user_id) VALUES (?, ?, ?, ?)",
      [title, description || "", filePath, user_id || 1]
    );

    res.status(201).json({
      message: "Dokumen berhasil ditambahkan",
      id: result.insertId,
      file_path: filePath,
    });
  } catch (err) {
    console.error("❌ Error insert docs:", err);
    res.status(500).json({ error: "Terjadi kesalahan server" });
  }
});

// Update dokumen
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    if (!title) return res.status(400).json({ error: "Judul wajib diisi" });

    const [result] = await pool.query(
      "UPDATE docs SET title = ?, description = ? WHERE id = ?",
      [title, description || "", id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Dokumen tidak ditemukan" });
    }

    res.json({ message: "Dokumen berhasil diperbarui" });
  } catch (err) {
    console.error("❌ Error update docs:", err);
    res.status(500).json({ error: "Terjadi kesalahan server" });
  }
});

// Hapus dokumen
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await pool.query("DELETE FROM docs WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Dokumen tidak ditemukan" });
    }

    res.json({ message: "Dokumen berhasil dihapus" });
  } catch (err) {
    console.error("❌ Error delete docs:", err);
    res.status(500).json({ error: "Terjadi kesalahan server" });
  }
});

export default router;
