import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box, Flex, Heading, IconButton, Input, VStack, Text, useToast,
  Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody,
  ModalFooter, ModalCloseButton, Button, Textarea, Divider,
  HStack, Badge,
} from "@chakra-ui/react";
import {
  FiPlus, FiArrowLeft, FiEdit2, FiTrash2, FiClock,
  FiCheckCircle, FiBookOpen,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

// === Axios dengan token ===
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// === Terjemahan hari ke Indonesia ===
const translateDay = (day) => {
  const map = {
    Monday: "Senin",
    Tuesday: "Selasa",
    Wednesday: "Rabu",
    Thursday: "Kamis",
    Friday: "Jumat",
    Saturday: "Sabtu",
    Sunday: "Minggu",
  };
  return map[day] || day;
};

function Schedules() {
  const navigate = useNavigate();
  const toast = useToast();

  const [kolom, setKolom] = useState({ todo: [], inprogress: [], done: [] });
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    content: "",
    date: "",
    note: "",
    status: "todo",
  });
  const [editMode, setEditMode] = useState(false);

  // === Ambil data dari backend ===
  useEffect(() => {
    ambilJadwal();
  }, []);

  const ambilJadwal = async () => {
    try {
      const res = await API.get("/schedules");
      const data = { todo: [], inprogress: [], done: [] };
      res.data.forEach((item) => data[item.status].push(item));
      setKolom(data);
    } catch {
      toast({ title: "Gagal memuat jadwal", status: "error" });
    }
  };

  const resetForm = () =>
    setFormData({ id: "", content: "", date: "", note: "", status: "todo" });

  // === Tambah & Ubah ===
  const handleSubmit = async () => {
    if (!formData.content.trim() || !formData.date) {
      toast({ title: "Lengkapi semua data!", status: "warning" });
      return;
    }

    try {
      if (editMode) {
        await API.put(`/schedules/${formData.id}`, formData);
        toast({ title: "Jadwal berhasil diperbarui ✨", status: "success" });
      } else {
        await API.post("/schedules", formData);
        toast({ title: "Jadwal berhasil ditambahkan 🚀", status: "success" });
      }
      ambilJadwal();
      resetForm();
      setIsOpen(false);
      setEditMode(false);
    } catch {
      toast({ title: "Gagal menyimpan jadwal", status: "error" });
    }
  };

  // === Hapus ===
  const handleDelete = async (itemId) => {
    try {
      await API.delete(`/schedules/${itemId}`);
      toast({ title: "Jadwal dihapus 🗑️", status: "info" });
      ambilJadwal();
    } catch {
      toast({ title: "Gagal menghapus jadwal", status: "error" });
    }
  };

  // === Edit ===
  const handleEdit = (item) => {
    setEditMode(true);
    setFormData(item);
    setIsOpen(true);
  };

  // === Pindah status ===
  const pindahStatus = async (ke, item) => {
    try {
      await API.patch(`/schedules/${item.id}/status`, { status: ke });
      ambilJadwal();
      toast({ title: `Jadwal dipindahkan ke ${ke}`, status: "success" });
    } catch {
      toast({ title: "Gagal memindahkan jadwal", status: "error" });
    }
  };

  const formatTanggal = (tanggal) => {
    return new Date(tanggal).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <Box p={6} minH="100vh" bgGradient="linear(to-r, gray.50, blue.50)">
      {/* Header */}
      <Flex justify="space-between" align="center" mb={10}>
        <Flex align="center" gap={3}>
          <IconButton
            icon={<FiArrowLeft />}
            aria-label="Kembali"
            variant="ghost"
            color="blue.600"
            fontSize="22px"
            onClick={() => navigate("/dashboard")}
          />
          <Heading size="lg" color="blue.700" fontWeight="extrabold">
            📅 Jadwal
          </Heading>
        </Flex>
        <Button
          leftIcon={<FiPlus />}
          bgGradient="linear(to-r, blue.400, purple.500)"
          color="white"
          rounded="full"
          shadow="md"
          _hover={{ shadow: "xl", transform: "scale(1.05)" }}
          onClick={() => {
            resetForm();
            setEditMode(false);
            setIsOpen(true);
          }}
        >
          Tambah Jadwal
        </Button>
      </Flex>

      {/* Kolom Todo & Inprogress */}
      <Flex gap={6} wrap="wrap" mb={10}>
        {["todo", "inprogress"].map((id) => {
          const col = {
            todo: { label: "Belum Dikerjakan", color: "red.400", icon: <FiBookOpen /> },
            inprogress: { label: "Sedang Dikerjakan", color: "blue.500", icon: <FiClock /> },
          }[id];

          return (
            <Box
              key={id}
              flex="1"
              minW="320px"
              bg="white"
              p={5}
              rounded="2xl"
              shadow="lg"
              borderTop="6px solid"
              borderColor={col.color}
            >
              <HStack mb={4}>
                <Box fontSize="20px" color={col.color}>{col.icon}</Box>
                <Heading size="md" color={col.color}>{col.label}</Heading>
                <Badge ml="auto" colorScheme="blue" rounded="full">
                  {kolom[id].length}
                </Badge>
              </HStack>

              <VStack align="stretch" spacing={3}>
                {kolom[id].map((item) => (
                  <Box
                    key={item.id}
                    p={4}
                    rounded="xl"
                    bg="gray.50"
                    border="1px solid"
                    borderColor="gray.200"
                    shadow="sm"
                  >
                    <Text fontWeight="semibold" color="gray.800">{item.content}</Text>
                    <Text fontSize="sm" color="gray.600">{item.note}</Text>
                    <Text fontSize="xs" color="gray.500">
                      📅 {formatTanggal(item.date)} ({translateDay(item.day_of_week)})
                    </Text>

                    <Flex mt={2} justify="space-between" align="center">
                      <HStack spacing={2}>
                        {id === "todo" && (
                          <Button size="xs" colorScheme="blue" onClick={() => pindahStatus("inprogress", item)}>
                            ▶ Kerjakan
                          </Button>
                        )}
                        {id === "inprogress" && (
                          <Button size="xs" colorScheme="green" onClick={() => pindahStatus("done", item)}>
                            ✔ Selesai
                          </Button>
                        )}
                      </HStack>

                      <HStack>
                        <IconButton size="sm" variant="ghost" icon={<FiEdit2 />} aria-label="Ubah" onClick={() => handleEdit(item)} />
                        <IconButton size="sm" colorScheme="red" icon={<FiTrash2 />} aria-label="Hapus" onClick={() => handleDelete(item.id)} />
                      </HStack>
                    </Flex>
                  </Box>
                ))}
              </VStack>
            </Box>
          );
        })}
      </Flex>

      {/* Kolom Done */}
      <Box bg="white" p={5} rounded="2xl" shadow="xl" borderTop="6px solid green">
        <HStack mb={4}>
          <FiCheckCircle size={22} color="green" />
          <Heading size="md" color="green.600">✅ Selesai</Heading>
          <Badge ml="auto" colorScheme="green" rounded="full">{kolom.done.length}</Badge>
        </HStack>
        <Divider mb={4} />
        <VStack align="stretch" spacing={3}>
          {kolom.done.map((item) => (
            <Box
              key={item.id}
              p={3}
              bg="green.50"
              rounded="xl"
              border="1px solid"
              borderColor="green.200"
              shadow="sm"
            >
              <Text fontWeight="medium" color="green.800">{item.content}</Text>
              <Text fontSize="sm" color="green.600">{item.note}</Text>
              <Text fontSize="xs" color="green.500">
                📅 {formatTanggal(item.date)} ({translateDay(item.day_of_week)})
              </Text>
              {/* Tombol Hapus untuk Done */}
              <Flex mt={2} justify="flex-end">
                <IconButton size="sm" colorScheme="red" icon={<FiTrash2 />} aria-label="Hapus" onClick={() => handleDelete(item.id)} />
              </Flex>
            </Box>
          ))}
        </VStack>
      </Box>

      {/* Modal Form */}
      <Modal isOpen={isOpen} onClose={() => { resetForm(); setIsOpen(false); setEditMode(false); }}>
        <ModalOverlay />
        <ModalContent rounded="2xl" shadow="xl">
          <ModalHeader>{editMode ? "Ubah Jadwal" : "Buat Jadwal"}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={3}>
              <Input placeholder="Nama Jadwal / Kegiatan" value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} />
              <Input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
              <Textarea placeholder="Catatan tambahan..." value={formData.note} onChange={(e) => setFormData({ ...formData, note: e.target.value })} />
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button mr={3} onClick={() => { resetForm(); setIsOpen(false); setEditMode(false); }}>Batal</Button>
            <Button colorScheme="blue" onClick={handleSubmit}>{editMode ? "Simpan" : "Buat"}</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}

export default Schedules;
