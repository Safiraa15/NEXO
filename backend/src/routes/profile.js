import express from "express";
import db from "../db.js";
import { authenticate } from "../middleware/auth.js";
import multer from "multer";
import path from "path";

const router = express.Router();

// Konfigurasi upload avatar
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// GET profile
router.get("/", authenticate, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [
      req.user.id,
    ]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Gagal ambil profil" });
  }
});

// UPDATE profile (bio + avatar)
router.put("/", authenticate, upload.single("avatar"), async (req, res) => {
  try {
    const { bio } = req.body;
    let avatarUrl = null;

    if (req.file) {
      avatarUrl = `/uploads/${req.file.filename}`;
    }

    await db.query(
      "UPDATE users SET bio = ?, avatarUrl = IFNULL(?, avatarUrl) WHERE id = ?",
      [bio, avatarUrl, req.user.id]
    );

    res.json({ message: "Profil berhasil diperbarui" });
  } catch (err) {
    res.status(500).json({ error: "Gagal update profil" });
  }
});

export default router;
