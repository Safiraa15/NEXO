// src/pages/Activities.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Heading,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Button,
  Flex,
} from "@chakra-ui/react";
import axios from "axios";
import { saveAs } from "file-saver";

function Activities() {
  const [activities, setActivities] = useState([]);
  const [username, setUsername] = useState("");
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        // Ambil username
        const profileRes = await axios.get(`${API_URL}/api/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const usernameFromProfile = profileRes.data.username || "Unknown";
        setUsername(usernameFromProfile);

        // Ambil tasks & schedules
        const [tasksRes, schedulesRes] = await Promise.all([
          axios.get(`${API_URL}/api/tasks`, { headers: { Authorization: `Bearer ${token}` } }),
          axios.get(`${API_URL}/api/schedules`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const allTasks = tasksRes.data.map(t => ({
          jenis: "Proyek",
          tanggal: t.deadline,
          status: t.status === "done" ? "Selesai" : "Belum Selesai",
        }));

        const allSchedules = schedulesRes.data.map(s => {
          const scheduleDate = s.tanggal ? new Date(s.tanggal) : null;
          const status =
            scheduleDate && scheduleDate.getTime() < today.getTime()
              ? "Selesai"
              : "Terjadwal";
          return {
            jenis: "Jadwal",
            tanggal: s.tanggal,
            status: status,
          };
        });

        setActivities([...allTasks, ...allSchedules]);
      } catch (err) {
        console.error("Gagal ambil aktivitas:", err.response?.data || err.message);
      }
    };

    fetchActivities();
  }, [API_URL]);

  const exportCSV = () => {
    if (!activities.length) return;
    const header = "Jenis,Nama,User,Tanggal,Status\n";
    const rows = activities
      .map(a => `${a.jenis},${a.nama},${username},${a.tanggal},${a.status}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "aktivitas.csv");
  };

  return (
    <Box p={6}>
      <Heading size="lg" mb={4}>
        📋 Semua Aktivitas
      </Heading>

      {activities.length === 0 ? (
        <Text color="gray.500">Belum ada aktivitas</Text>
      ) : (
        <Table variant="simple" bg="white" rounded="lg" shadow="md">
          <Thead bg="blue.50">
            <Tr>
              <Th>Jenis</Th>
              <Th>Nama</Th>
              <Th>User</Th>
              <Th>Tanggal</Th>
              <Th>Status</Th>
            </Tr>
          </Thead>
          <Tbody>
            {activities.map((a, i) => (
              <Tr key={i}>
                <Td>
                  <Badge colorScheme={a.jenis === "Proyek" ? "blue" : "green"}>
                    {a.jenis}
                  </Badge>
                </Td>
                <Td>{a.nama}</Td>
                <Td>{username}</Td>
                <Td>{a.tanggal ? new Date(a.tanggal).toLocaleDateString("id-ID") : "-"}</Td>
                <Td>
                  <Badge
                    colorScheme={a.status === "Selesai" ? "gray" : "blue"}
                  >
                    {a.status}
                  </Badge>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      )}

      <Flex justify="flex-end" mt={4}>
        <Button colorScheme="blue" onClick={exportCSV}>
          Export CSV
        </Button>
      </Flex>
    </Box>
  );
}

export default Activities;
