// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Flex,
  Text,
  SimpleGrid,
  Icon,
  Image,
  Spinner,
  Button,
  Badge,
  Avatar,
} from "@chakra-ui/react";
import {
  FaProjectDiagram,
  FaClock,
  FaChartLine,
  FaFolderOpen,
  FaUsers,
  FaComments,
  FaBell,
} from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logo from "/assets/logo.png";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tugas, setTugas] = useState([]);
  const [jadwal, setJadwal] = useState([]);
  const [laporan, setLaporan] = useState([]);
  const [dokumen, setDokumen] = useState([]);
  const [tim, setTim] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return navigate("/login");

        const [
          userRes,
          tugasRes,
          jadwalRes,
          laporanRes,
          dokRes,
          timRes,
          activitiesRes,
        ] = await Promise.all([
          axios.get(`${API_URL}/api/profile`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/api/tasks`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/api/schedules`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/api/reports`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/api/docs`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/api/team`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get(`${API_URL}/api/activities`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        setUser(userRes.data);
        setTugas(Array.isArray(tugasRes.data) ? tugasRes.data : []);
        setJadwal(Array.isArray(jadwalRes.data) ? jadwalRes.data : []);
        setLaporan(Array.isArray(laporanRes.data) ? laporanRes.data : []);
        setDokumen(Array.isArray(dokRes.data) ? dokRes.data : []);
        setTim(Array.isArray(timRes.data) ? timRes.data : []);
        setActivities(Array.isArray(activitiesRes.data) ? activitiesRes.data : []);
      } catch (err) {
        console.error("Gagal mengambil data:", err);
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate, API_URL]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return (
      <Flex
        minH="100vh"
        align="center"
        justify="center"
        bgGradient="linear(to-br, brand.50, brand.100)"
      >
        <Spinner size="xl" color="brand.500" />
      </Flex>
    );
  }

  return (
    <Flex
      direction="column"
      align="center"
      minH="100vh"
      bgGradient="linear(to-br, brand.50, brand.100)"
      p={6}
    >
      {/* Header */}
      <Flex w="full" maxW="900px" justify="center" align="center" mb={4} position="relative">
        <Image src={logo} alt="Logo" boxSize="120px" />

        <Flex gap={4} position="absolute" right={0} align="center">
          {/* Notifikasi */}
          <Box
            position="relative"
            cursor="pointer"
            onClick={() => navigate("/notifications")} // ✅ diarahkan ke Notification.jsx
          >
            <Icon as={FaBell} boxSize={6} color="brand.600" />
            {activities.length > 0 && (
              <Badge
                colorScheme="red"
                rounded="full"
                position="absolute"
                top="-2"
                right="-2"
                fontSize="0.7em"
              >
                {activities.length}
              </Badge>
            )}
          </Box>

          {/* Profil */}
          <Box cursor="pointer" onClick={() => navigate("/profile")}>
            <Avatar
              name={user?.username || "Pengguna"}
              src={
                user?.avatarUrl
                  ? `${API_URL}${user.avatarUrl}`
                  : "/assets/default-avatar.png"
              }
              size="sm"
            />
          </Box>
        </Flex>
      </Flex>

      {/* Sambutan */}
      <Flex align="baseline" gap={2}>
        <Text fontSize="2xl" fontWeight="semibold" color="brand.500">
          Selamat Datang
        </Text>
        <Text fontSize="2xl" fontWeight="bold" color="brand.700">
          di Workspace
        </Text>
        <Text fontSize="2xl" fontWeight="extrabold" color="accent.100">
          {user?.companyName || "Nexo"}
        </Text>
      </Flex>

      <Text fontSize="md" color="gray.600" mt={1}>
        Halo, {user?.username || "Karyawan"} 👋 Siap berkolaborasi hari ini?
      </Text>

      {/* Menu Navigasi */}
      <SimpleGrid columns={{ base: 2, md: 3 }} spacing={5} mt={8} w="full" maxW="900px">
        <MenuCard
          icon={FaProjectDiagram}
          label="Proyek"
          jumlah={tugas.length}
          onClick={() => navigate("/tasks")}
        />
        <MenuCard
          icon={FaClock}
          label="Jadwal"
          jumlah={jadwal.length}
          onClick={() => navigate("/schedules")}
        />
        <MenuCard
          icon={FaChartLine}
          label="Laporan"
          jumlah={laporan.length}
          onClick={() => navigate("/reports")}
        />
        <MenuCard
          icon={FaFolderOpen}
          label="Dokumen"
          jumlah={dokumen.length}
          onClick={() => navigate("/docs")}
        />
        <MenuCard
          icon={FaUsers}
          label="Tim"
          jumlah={tim.length}
          onClick={() => navigate("/team")}
        />
        <MenuCard
          icon={FaBell}
          label="Aktivitas"
          jumlah={activities.length}
          onClick={() => navigate("/activities")}
        />
      </SimpleGrid>

      {/* Tombol Chat */}
      <Box
        position="fixed"
        bottom="30px"
        right="30px"
        bg="brand.500"
        color="white"
        p={5}
        rounded="full"
        shadow="2xl"
        cursor="pointer"
        transition="all 0.2s ease-in-out"
        _hover={{ bg: "brand.600", transform: "scale(1.1)" }}
        onClick={() => navigate("/chat")}
      >
        <Icon as={FaComments} boxSize={6} />
      </Box>

      {/* Footer */}
      <Text fontSize="sm" color="gray.500" mt={10}>
        © {user?.companyName || "Nexo"} @2025
      </Text>

      {/* Logout */}
      <Button colorScheme="red" size="sm" mt={4} onClick={handleLogout}>
        Keluar
      </Button>
    </Flex>
  );
}

// Kartu Menu
function MenuCard({ icon, label, jumlah, onClick }) {
  return (
    <Box
      bg="white"
      rounded="3xl"
      shadow="xl"
      p={6}
      textAlign="center"
      cursor="pointer"
      transition="all 0.3s ease-in-out"
      _hover={{ bg: "brand.50", transform: "translateY(-6px)", shadow: "2xl" }}
      onClick={onClick}
    >
      <Icon as={icon} boxSize={14} color="brand.600" mb={3} />
      <Text fontWeight="bold" color="brand.700" fontSize="lg">
        {label}
      </Text>
      {jumlah > 0 && (
        <Text fontSize="sm" color="gray.500">
          {jumlah} item
        </Text>
      )}
    </Box>
  );
}

export default Dashboard;
