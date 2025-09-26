import React, { useState } from "react";
import {
  Box,
  Button,
  Input,
  Textarea,
  VStack,
  HStack,
  Checkbox,
  Select,
} from "@chakra-ui/react";
import axios from "axios";

function TaskForm({ onSuccess, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [kategori, setKategori] = useState("lainnya"); // default
  const [priority, setPriority] = useState("Medium");
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        alert("⚠️ Kamu belum login, token tidak ditemukan!");
        setLoading(false);
        return;
      }

      await axios.post(
        `${API_URL}/api/tasks`,
        {
          title,
          description,
          deadline,
          kategori,
          priority,
          status: "todo",
          progress: 0,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // kirim token
          },
        }
      );

      // reset form
      setTitle("");
      setDescription("");
      setDeadline("");
      setKategori("lainnya");
      setPriority("Medium");

      if (onSuccess) onSuccess(); // refresh list
    } catch (err) {
      console.error("❌ Gagal simpan tugas:", err);
      alert("Gagal simpan tugas, coba login ulang.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box bg="white" p={4} rounded="md" shadow="sm" mb={4}>
      <VStack spacing={3} align="stretch">
        <Input
          placeholder="Judul tugas"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Textarea
          placeholder="Deskripsi tugas"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        {/* Pilihan kategori */}
        <HStack spacing={6}>
          <Checkbox
            isChecked={kategori === "kampus"}
            onChange={() => setKategori("kampus")}
          >
            Tugas Kampus
          </Checkbox>
          <Checkbox
            isChecked={kategori === "lainnya"}
            onChange={() => setKategori("lainnya")}
          >
            Tugas Lainnya
          </Checkbox>
        </HStack>

        {/* Prioritas */}
        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </Select>

        {/* Tombol aksi */}
        <HStack spacing={3}>
          <Button
            bg="#1C6EA4"
            color="white"
            onClick={handleSubmit}
            isLoading={loading}
          >
            Simpan
          </Button>
          <Button variant="outline" onClick={onCancel}>
            Batal
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
}

export default TaskForm;
