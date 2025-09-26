// src/pages/Notification.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Heading,
  Text,
  Flex,
  Badge,
  VStack,
} from "@chakra-ui/react";
import axios from "axios";

function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [username, setUsername] = useState("");
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        // Ambil username
        const profileRes = await axios.get(`${API_URL}/api/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsername(profileRes.data.username || "Unknown");

        // Ambil tasks & schedules
        const [tasksRes, schedulesRes] = await Promise.all([
          axios.get(`${API_URL}/api/tasks`, { headers: { Authorization: `Bearer ${token}` } }),
          axios.get(`${API_URL}/api/schedules`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const soonTasks = tasksRes.data.filter(t => {
          const deadline = t.deadline ? new Date(t.deadline) : null;
          return deadline && deadline.setHours(0,0,0,0) === today.getTime();
        }).map(t => ({
          jenis: "Proyek",
          nama: t.nama,
          tanggal: t.deadline,
          status: t.status === "done" ? "Selesai" : "Belum Selesai",
        }));

        const soonSchedules = schedulesRes.data.filter(s => {
          const tanggal = s.tanggal ? new Date(s.tanggal) : null;
          return tanggal && tanggal.setHours(0,0,0,0) === today.getTime();
        }).map(s => ({
          jenis: "Jadwal",
          nama: s.nama,
          tanggal: s.tanggal,
          status: "Terjadwal",
        }));

        setNotifications([...soonTasks, ...soonSchedules]);
      } catch (err) {
        console.error("Gagal ambil notifikasi:", err.response?.data || err.message);
      }
    };

    fetchNotifications();
  }, [API_URL]);

  return (
    <Box p={6}>
      <Heading size="lg" mb={4}>
        🔔 Notifikasi Mendesak Hari Ini
      </Heading>

      {notifications.length === 0 ? (
        <Text color="gray.500">Tidak ada aktivitas mendesak hari ini ✅</Text>
      ) : (
        <VStack align="stretch" spacing={3}>
          {notifications.map((a, i) => (
            <Flex
              key={i}
              p={3}
              bg="red.50"
              rounded="xl"
              justify="space-between"
              align="center"
            >
              <Box>
                <Text fontWeight="medium">{a.nama}</Text>
                <Text fontSize="sm" color="gray.600">
                  {a.jenis} — {a.tanggal ? new Date(a.tanggal).toLocaleDateString("id-ID") : "-"} — {username}
                </Text>
              </Box>
              <Badge colorScheme="red">{a.status}</Badge>
            </Flex>
          ))}
        </VStack>
      )}
    </Box>
  );
}

export default Notification;
