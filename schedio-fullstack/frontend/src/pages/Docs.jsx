import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Text,
  VStack,
  Heading,
  HStack,
  useToast,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Link,
  Textarea,
  IconButton,
  Badge,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  SimpleGrid,
} from "@chakra-ui/react";
import {
  FiUpload,
  FiDownload,
  FiTrash2,
  FiPlus,
  FiArrowLeft,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function Docs() {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showForm, setShowForm] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();

  const fetchDocs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/docs");
      setDocs(res.data);
    } catch (err) {
      console.error("Gagal ambil dokumen:", err);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file || !title) {
      toast({
        title: "Lengkapi data.",
        description: "Nama dokumen dan file wajib diisi.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("user_id", 1);
    formData.append("title", title);
    formData.append("description", description);

    try {
      await axios.post("http://localhost:5000/api/docs", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast({
        title: "Upload berhasil!",
        description: `${title} telah ditambahkan.`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      setTitle("");
      setFile(null);
      setDescription("");
      setShowForm(false);
      fetchDocs();
    } catch (err) {
      toast({
        title: "Gagal upload.",
        description: "Terjadi kesalahan saat mengunggah file.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/docs/${id}`);
      toast({
        title: "Hapus berhasil!",
        status: "info",
        duration: 2000,
        isClosable: true,
      });
      fetchDocs();
    } catch (err) {
      toast({
        title: "Gagal hapus.",
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    }
  };

  const totalDocs = docs.length;
  const lastDoc = totalDocs > 0 ? docs[0].title : "-";

  return (
    <Box
      p={8}
      bgGradient="linear(to-br, #d0e7ff, #f0f4f8)"
      minH="100vh"
      fontFamily="heading"
    >
      {/* Header */}
      <Flex justify="space-between" align="center" mb={8}>
        <HStack spacing={4}>
          <IconButton
            icon={<FiArrowLeft />}
            onClick={() => navigate("/dashboard")}
            aria-label="Kembali"
            variant="ghost"
            colorScheme="blue"
            size="lg"
            _hover={{ bg: "blue.200", color: "white", transform: "scale(1.1)" }}
          />
          <Heading size="lg" color="#0077ff" fontWeight="extrabold">
            📂 Manajemen Dokumen
          </Heading>
        </HStack>
        <Button
          leftIcon={<FiPlus />}
          bg="#0077ff"
          color="white"
          rounded="full"
          fontWeight="bold"
          _hover={{ bg: "#3399ff", transform: "scale(1.05)", boxShadow: "0 0 15px #0077ff" }}
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Batal" : "Tambah Dokumen"}
        </Button>
      </Flex>

      {/* Statistik */}
      <SimpleGrid columns={[1, 3]} spacing={6} mb={8}>
        <Card p={6} shadow="md" bg="white" borderRadius="2xl" _hover={{ transform: "scale(1.03)", boxShadow: "0 0 10px #0077ff" }}>
          <Stat>
            <StatLabel color="#0077ff" fontWeight="bold">Total Dokumen</StatLabel>
            <StatNumber color="#0077ff" fontSize="2xl">{totalDocs}</StatNumber>
            <StatHelpText color="gray.600">Semua file tersimpan</StatHelpText>
          </Stat>
        </Card>
        <Card p={6} shadow="md" bg="white" borderRadius="2xl" _hover={{ transform: "scale(1.03)", boxShadow: "0 0 10px #0077ff" }}>
          <Stat>
            <StatLabel color="#0077ff" fontWeight="bold">Terakhir Ditambahkan</StatLabel>
            <StatNumber color="#0077ff" fontSize="xl" noOfLines={1}>{lastDoc}</StatNumber>
            <StatHelpText color="gray.600">Dokumen terbaru</StatHelpText>
          </Stat>
        </Card>
        <Card p={6} shadow="md" bg="white" borderRadius="2xl" _hover={{ transform: "scale(1.03)", boxShadow: "0 0 10px #0077ff" }}>
          <Stat>
            <StatLabel color="#0077ff" fontWeight="bold">Status</StatLabel>
            <StatNumber color="#0077ff" fontSize="xl">Aktif</StatNumber>
            <StatHelpText color="gray.600">Sistem berjalan normal</StatHelpText>
          </Stat>
        </Card>
      </SimpleGrid>

      {/* Upload Form */}
      {showForm && (
        <Card shadow="md" border="1px" borderColor="#0077ff" mb={8} p={6} borderRadius="2xl" bg="white" _hover={{ boxShadow: "0 0 15px #0077ff" }}>
          <CardHeader>
            <Heading size="md" color="#0077ff" fontWeight="extrabold">
              Tambah Dokumen Baru
            </Heading>
          </CardHeader>
          <CardBody>
            <Box as="form" onSubmit={handleUpload}>
              <VStack spacing={5} align="stretch">
                <FormControl>
                  <FormLabel color="#0077ff" fontWeight="bold">Nama Dokumen</FormLabel>
                  <Input
                    placeholder="Contoh: Laporan Proyek"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    borderColor="#0077ff"
                    _hover={{ borderColor: "#3399ff" }}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel color="#0077ff" fontWeight="bold">Deskripsi</FormLabel>
                  <Textarea
                    placeholder="Tambahkan deskripsi singkat..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    borderColor="#0077ff"
                    _hover={{ borderColor: "#3399ff" }}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel color="#0077ff" fontWeight="bold">File</FormLabel>
                  <Input
                    type="file"
                    onChange={(e) => setFile(e.target.files[0])}
                    border="1px solid"
                    borderColor="#0077ff"
                    p={2}
                    rounded="md"
                    _hover={{ borderColor: "#3399ff" }}
                  />
                </FormControl>

                <Button
                  type="submit"
                  leftIcon={<FiUpload />}
                  bg="#0077ff"
                  color="white"
                  fontWeight="bold"
                  _hover={{ bg: "#3399ff", transform: "scale(1.05)", boxShadow: "0 0 15px #0077ff" }}
                  alignSelf="flex-start"
                >
                  Upload
                </Button>
              </VStack>
            </Box>
          </CardBody>
        </Card>
      )}

      {/* Docs List */}
      <Flex wrap="wrap" gap={6}>
        {docs.length === 0 ? (
          <Text color="gray.500" fontStyle="italic" fontSize="lg">
            Belum ada dokumen.
          </Text>
        ) : (
          docs.map((d) => (
            <Card
              key={d.id}
              w="280px"
              shadow="md"
              rounded="2xl"
              bg="white"
              border="1px"
              borderColor="#0077ff"
              _hover={{ shadow: "lg", transform: "scale(1.03)", boxShadow: "0 0 10px #0077ff" }}
              transition="all 0.3s"
            >
              <CardHeader pb={2}>
                <Heading size="sm" noOfLines={1} color="#0077ff" fontWeight="bold">
                  {d.title}
                </Heading>
              </CardHeader>
              <CardBody>
                <Text fontSize="sm" color="gray.600" noOfLines={3}>
                  {d.description || "Tanpa deskripsi"}
                </Text>
                <Badge colorScheme="blue" mt={2} fontWeight="bold">
                  Dokumen
                </Badge>
                <Text fontSize="xs" color="gray.500" mt={1}>
                  File: {d.file_path.split("/").pop()}
                </Text>
              </CardBody>
              <CardFooter>
                <HStack spacing={2}>
                  <Button
                    as={Link}
                    href={`/${d.file_path}`}
                    isExternal
                    size="sm"
                    leftIcon={<FiDownload />}
                    bg="#0077ff"
                    color="white"
                    _hover={{ bg: "#3399ff", boxShadow: "0 0 8px #0077ff" }}
                  >
                    Download
                  </Button>
                  <Button
                    size="sm"
                    leftIcon={<FiTrash2 />}
                    colorScheme="red"
                    variant="outline"
                    _hover={{ bg: "red.400", color: "white" }}
                    onClick={() => handleDelete(d.id)}
                  >
                    Hapus
                  </Button>
                </HStack>
              </CardFooter>
            </Card>
          ))
        )}
      </Flex>
    </Box>
  );
}

export default Docs;
