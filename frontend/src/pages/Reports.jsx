import React, { useEffect, useState } from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  VStack,
  Divider,
  Button,
  IconButton,
  useToast,
  Badge,
  Stat,
  StatLabel,
  StatNumber,
  SimpleGrid,
  Card,
  CardBody,
} from "@chakra-ui/react";
import {
  FiArrowLeft,
  FiBarChart2,
  FiCheckCircle,
  FiList,
  FiDownload,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import axios from "axios";

function Reports() {
  const navigate = useNavigate();
  const toast = useToast();

  const [tugas, setTugas] = useState([]);
  const [jadwal, setJadwal] = useState([]);
  const [aktivitas, setAktivitas] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    ambilData();
  }, []);

  const ambilData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/activities");
      setTugas(res.data.tasks || []);
      setJadwal(res.data.schedules || []);
      setAktivitas(res.data.activities || []);
      setUsers(res.data.users || []);
    } catch (err) {
      toast({ title: "Gagal memuat data laporan", status: "error" });
    }
  };

  const getUsername = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user ? user.username : "Tidak Diketahui";
  };

  // Statistik Tugas
  const totalTugas = tugas.length;
  const dalamProses = tugas.filter((t) => t.status === "inprogress").length;
  const selesai = tugas.filter((t) => t.status === "done").length;

  const statsTugas = [
    { name: "Belum", value: tugas.filter((t) => t.status === "todo").length },
    { name: "Dalam Proses", value: dalamProses },
    { name: "Selesai", value: selesai },
  ];

  // Statistik Jadwal
  const statsJadwal = jadwal.reduce((acc, s) => {
    acc[s.status] = (acc[s.status] || 0) + 1;
    return acc;
  }, {});

  const barData = [
    { name: "Belum Dikerjakan", value: statsJadwal["todo"] || 0 },
    { name: "Dalam Proses", value: statsJadwal["inprogress"] || 0 },
    { name: "Selesai", value: statsJadwal["done"] || 0 },
  ];

  const WARNA = ["#3182CE", "#805AD5", "#38A169"];

  // Tugas Mendesak
  const tugasMendesak = tugas.filter((t) => {
    if (!t.deadline) return false;
    const now = new Date();
    const deadline = new Date(t.deadline);
    const diffDays = (deadline - now) / (1000 * 60 * 60 * 24);
    return t.status === "todo" && diffDays <= 1 && diffDays >= 0;
  });

  // Export CSV
  const exportCSV = () => {
    if (tugas.length === 0) {
      toast({ title: "Tidak ada data untuk diekspor", status: "warning" });
      return;
    }
    const header = ["ID", "Konten", "Catatan", "Status"];
    const rows = tugas.map((t) => [t.id, t.content, t.note, t.status]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `laporan_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Export CSV berhasil", status: "success" });
  };

  return (
    <Box p={6} minH="100vh" bg="blue.50">
      {/* Header */}
      <Flex justify="space-between" align="center" mb={8}>
        <Flex align="center" gap={3}>
          <IconButton
            icon={<FiArrowLeft />}
            aria-label="Kembali ke Dashboard"
            variant="ghost"
            color="blue.700"
            fontSize="24px"
            onClick={() => navigate("/dashboard")}
          />
          <Heading size="lg" color="blue.800" fontWeight="extrabold">
            📊 Laporan
          </Heading>
        </Flex>
        <Button
          leftIcon={<FiDownload />}
          colorScheme="blue"
          variant="solid"
          onClick={exportCSV}
        >
          Export CSV
        </Button>
      </Flex>

      {/* KPI Cards */}
      <SimpleGrid columns={[1, 3]} spacing={6} mb={8}>
        <Card shadow="lg" rounded="2xl" _hover={{ shadow: "xl" }}>
          <CardBody>
            <Stat>
              <StatLabel>Total Tugas</StatLabel>
              <StatNumber>{totalTugas}</StatNumber>
            </Stat>
          </CardBody>
        </Card>
        <Card shadow="lg" rounded="2xl" _hover={{ shadow: "xl" }}>
          <CardBody>
            <Stat>
              <StatLabel>Dalam Proses</StatLabel>
              <StatNumber color="blue.500">{dalamProses}</StatNumber>
            </Stat>
          </CardBody>
        </Card>
        <Card shadow="lg" rounded="2xl" _hover={{ shadow: "xl" }}>
          <CardBody>
            <Stat>
              <StatLabel>Selesai</StatLabel>
              <StatNumber color="green.500">{selesai}</StatNumber>
            </Stat>
          </CardBody>
        </Card>
      </SimpleGrid>

      <Flex gap={8} wrap="wrap">
        {/* Pie Chart Tugas */}
        <Box
          flex="1"
          minW="320px"
          bg="white"
          p={6}
          rounded="2xl"
          shadow="lg"
          _hover={{ shadow: "xl" }}
        >
          <Heading size="md" mb={4} color="blue.600" display="flex" gap={2}>
            <FiList /> Status Tugas
          </Heading>
          {statsTugas.every((s) => s.value === 0) ? (
            <Text color="gray.500">Belum ada data tugas</Text>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statsTugas}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={90}
                  dataKey="value"
                >
                  {statsTugas.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={WARNA[index % WARNA.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Box>

        {/* Bar Chart Jadwal */}
        <Box
          flex="1"
          minW="320px"
          bg="white"
          p={6}
          rounded="2xl"
          shadow="lg"
          _hover={{ shadow: "xl" }}
        >
          <Heading size="md" mb={4} color="blue.600" display="flex" gap={2}>
            <FiBarChart2 /> Status Jadwal
          </Heading>
          {barData.every((b) => b.value === 0) ? (
            <Text color="gray.500">Belum ada data jadwal</Text>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3182CE" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Box>
      </Flex>

      {/* Tugas Mendesak */}
      {tugasMendesak.length > 0 && (
        <Box
          mt={10}
          bg="red.50"
          p={6}
          rounded="2xl"
          shadow="lg"
          _hover={{ shadow: "xl" }}
        >
          <Heading size="md" mb={4} color="red.600">
            ⚠️ Tugas Mendesak
          </Heading>
          <Divider mb={4} />
          <VStack align="stretch" spacing={3}>
            {tugasMendesak.map((item) => (
              <Flex
                key={item.id}
                p={3}
                bg="red.100"
                rounded="xl"
                align="center"
                justify="space-between"
                _hover={{ bg: "red.200" }}
              >
                <Box>
                  <Text fontWeight="medium" color="red.800">
                    {item.content}
                  </Text>
                  <Text fontSize="sm" color="red.600">
                    Tenggat: {new Date(item.deadline).toLocaleString("id-ID")}
                  </Text>
                </Box>
                <Badge colorScheme="red" rounded="full">
                  Mendesak
                </Badge>
              </Flex>
            ))}
          </VStack>
        </Box>
      )}

      {/* Tugas Selesai */}
      <Box
        mt={10}
        bg="white"
        p={6}
        rounded="2xl"
        shadow="lg"
        _hover={{ shadow: "xl" }}
      >
        <Heading size="md" mb={4} color="green.600" display="flex" gap={2}>
          <FiCheckCircle /> Tugas Selesai
        </Heading>
        <Divider mb={4} />
        <VStack align="stretch" spacing={3}>
          {tugas.filter((t) => t.status === "done").length === 0 ? (
            <Text color="gray.500">Belum ada tugas selesai</Text>
          ) : (
            tugas
              .filter((t) => t.status === "done")
              .map((item) => (
                <Flex
                  key={item.id}
                  p={3}
                  bg="green.50"
                  rounded="xl"
                  align="center"
                  justify="space-between"
                  _hover={{ bg: "green.100" }}
                >
                  <Box>
                    <Text fontWeight="medium" color="green.800">
                      {item.content}
                    </Text>
                    <Text fontSize="sm" color="green.600">
                      {item.note}
                    </Text>
                  </Box>
                  <Badge colorScheme="green" rounded="full">
                    Selesai
                  </Badge>
                </Flex>
              ))
          )}
        </VStack>
      </Box>

      {/* Aktivitas Terbaru */}
      <Box
        mt={10}
        bg="white"
        p={6}
        rounded="2xl"
        shadow="lg"
        _hover={{ shadow: "xl" }}
      >
        <Heading size="md" mb={4} color="purple.600">
          🔔 Aktivitas Terbaru
        </Heading>
        <Divider mb={4} />
        <VStack align="stretch" spacing={3}>
          {aktivitas.length > 0 ? (
            aktivitas.slice(0, 5).map((act) => (
              <Flex
                key={act.id}
                p={3}
                bg="gray.50"
                rounded="xl"
                align="center"
                justify="space-between"
                _hover={{ bg: "gray.100" }}
              >
                <Box>
                  <Text fontWeight="medium">{act.title || act.content}</Text>
                  <Text fontSize="sm" color="gray.600">
                    {act.note || ""} — {getUsername(act.user_id)} —{" "}
                    {new Date(act.created_at).toLocaleString("id-ID")}
                  </Text>
                </Box>
                <Badge
                  colorScheme={
                    act.status === "done"
                      ? "green"
                      : act.status === "inprogress"
                      ? "blue"
                      : "gray"
                  }
                  rounded="full"
                >
                  {act.status === "todo"
                    ? "Belum"
                    : act.status === "inprogress"
                    ? "Dalam Proses"
                    : "Selesai"}
                </Badge>
              </Flex>
            ))
          ) : (
            <Text fontSize="sm" color="gray.500">
              Belum ada aktivitas terbaru
            </Text>
          )}
        </VStack>
      </Box>
    </Box>
  );
}

export default Reports;
