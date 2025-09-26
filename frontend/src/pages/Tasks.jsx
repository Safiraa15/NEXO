// src/pages/Tasks.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  VStack,
  useToast,
  Input,
  Textarea,
  Collapse,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Badge,
  IconButton,
  Select,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  FaPlusCircle,
  FaArrowRight,
  FaArrowLeft,
  FaTrashAlt,
  FaCheckCircle,
  FaClipboardList,
  FaEdit,
  FaSave,
  FaTasks,
  FaSpinner,
  FaRegSmileBeam,
  FaUsers,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const TEAMS = ["Web Development", "Tim Kreatif", "Tim Pemasaran & Strategi"];

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [notes, setNotes] = useState("");
  const [team, setTeam] = useState(TEAMS[0]);
  const [editingProgress, setEditingProgress] = useState({});
  const toast = useToast();
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Gagal mengambil project:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const resetForm = () => {
    setTitle("");
    setDeadline("");
    setNotes("");
    setTeam(TEAMS[0]);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/tasks/${editingId}`, {
          title,
          deadline,
          notes,
          team,
        });
        toast({ title: "Project berhasil diperbarui", status: "success" });
      } else {
        await axios.post("http://localhost:5000/api/tasks", {
          title,
          deadline,
          notes,
          team,
          status: "todo",
          progress: 0,
        });
        toast({ title: "Project berhasil ditambahkan", status: "success" });
      }
      resetForm();
      fetchTasks();
    } catch (err) {
      toast({ title: "Gagal menyimpan project", status: "error" });
    }
  };

  const handleStatus = async (id, currentStatus) => {
    let newStatus = "";
    if (currentStatus === "todo") newStatus = "in_progress";
    else if (currentStatus === "in_progress") newStatus = "done";
    else return;

    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}/status`, {
        status: newStatus,
      });
      fetchTasks();
    } catch (err) {
      console.error("Gagal update status:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      toast({ title: "Project dihapus", status: "info" });
      fetchTasks();
    } catch (err) {
      console.error("Gagal hapus project:", err);
    }
  };

  const handleBackTodo = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}/status`, { status: "todo" });
      fetchTasks();
    } catch (err) {
      console.error("Gagal kembalikan ke TODO:", err);
    }
  };

  const handleEditProject = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setDeadline(task.deadline || "");
    setNotes(task.notes || "");
    setTeam(task.team);
    setShowForm(true);
  };

  const handleProgressChange = (id, value) => {
    setEditingProgress((prev) => ({ ...prev, [id]: value }));
  };

  const saveProgress = async (id) => {
    const value = editingProgress[id];
    if (value < 0 || value > 100) {
      toast({ title: "Progress harus 0-100%", status: "warning" });
      return;
    }
    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}/progress`, { progress: value });
      toast({ title: "Progress berhasil diperbarui", status: "success" });
      setEditingProgress((prev) => ({ ...prev, [id]: undefined }));
      fetchTasks();
    } catch (err) {
      toast({ title: "Gagal update progress", status: "error" });
    }
  };

  const renderTaskCard = (task) => {
    let cardBg = "white";
    let badgeColor = "gray";

    if (task.status === "todo") { cardBg = "red.50"; badgeColor = "red"; }
    else if (task.status === "in_progress") { cardBg = "blue.50"; badgeColor = "blue"; }
    else if (task.status === "done") { cardBg = "green.50"; badgeColor = "green"; }

    return (
      <motion.div key={task.id} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }}>
        <Card bg={cardBg} shadow="md" rounded="2xl" p={2}>
          <CardHeader pb={0}>
            <Heading size="sm">{task.title}</Heading>
            <Badge mt={1} colorScheme={badgeColor}>
              {task.status === "todo" ? "TODO" : task.status === "in_progress" ? "DALAM PROSES" : "SELESAI"}
            </Badge>
          </CardHeader>
          <CardBody>
            {task.deadline && <Text fontSize="xs" color="red.500">📅 {new Date(task.deadline).toLocaleDateString("id-ID")}</Text>}
            {task.notes && <Text fontSize="sm" color="gray.600">📝 {task.notes}</Text>}
            <Flex align="center" gap={1}>
              <FaUsers color="#805ad5" />
              <Text fontSize="sm" color="purple.600">{task.team}</Text>
            </Flex>

            {/* Tombol edit ikon pensil di TODO & DALAM PROSES */}
            {(task.status === "todo" || task.status === "in_progress") && (
              <IconButton
                size="sm"
                colorScheme="blue"
                icon={<FaEdit />}
                mt={2}
                aria-label="Edit Project"
                onClick={() => handleEditProject(task)}
              />
            )}

            {/* Progress editing */}
            {task.status === "in_progress" && (
              <Flex align="center" gap={2} mt={2}>
                <Text fontSize="sm">Progress: </Text>
                {editingProgress[task.id] !== undefined ? (
                  <>
                    <Input size="sm" type="number" max={100} min={0} value={editingProgress[task.id]} onChange={(e) => handleProgressChange(task.id, e.target.value)} />
                    <IconButton size="sm" colorScheme="green" icon={<FaSave />} onClick={() => saveProgress(task.id)} />
                  </>
                ) : (
                  <>
                    <Text fontSize="sm">{task.progress || 0}%</Text>
                    <IconButton size="sm" colorScheme="blue" icon={<FaEdit />} onClick={() => handleProgressChange(task.id, task.progress || 0)} />
                  </>
                )}
              </Flex>
            )}
          </CardBody>
          <CardFooter justify="space-between">
            {task.status === "in_progress" && (
              <IconButton size="sm" colorScheme="orange" icon={<FaArrowLeft />} onClick={() => handleBackTodo(task.id)} title="Kembali ke TODO" />
            )}
            {task.status !== "done" && (
              <IconButton size="sm" colorScheme="teal" icon={<FaArrowRight />} onClick={() => handleStatus(task.id, task.status)} />
            )}
            {task.status === "done" && <IconButton size="sm" colorScheme="green" icon={<FaCheckCircle />} isDisabled />}
            <IconButton size="sm" colorScheme="red" icon={<FaTrashAlt />} onClick={() => handleDelete(task.id)} />
          </CardFooter>
        </Card>
      </motion.div>
    );
  };

  const renderStatusBoard = (status, color, IconComp) => {
    return (
      <Box flex="1" bg={color} p={4} rounded="xl" shadow="md">
        <Heading size="md" mb={4} display="flex" alignItems="center" gap={2}>
          <IconComp /> {status === "todo" ? "TODO" : status === "in_progress" ? "DALAM PROSES" : "SELESAI"}
        </Heading>
        {TEAMS.map((teamName) => {
          const filteredTasks = tasks.filter(t => t.status === status && t.team === teamName);
          if (!filteredTasks.length) return null;

          let teamBg = status === "todo" ? "red.100" : status === "in_progress" ? "blue.100" : "green.100";

          return (
            <Box key={teamName} mb={4} p={2} bg={teamBg} rounded="md">
              <Heading size="sm" mb={2}>{teamName}</Heading>
              <VStack spacing={3} align="stretch">{filteredTasks.map(renderTaskCard)}</VStack>
            </Box>
          );
        })}
      </Box>
    );
  };

  return (
    <Box p={6}>
      <Flex justify="space-between" align="center" mb={6}>
        <Flex align="center" gap={2}>
          <IconButton aria-label="Kembali" icon={<FaArrowLeft />} colorScheme="blue" variant="ghost" size="sm" onClick={() => navigate("/dashboard")} />
          <FaClipboardList size="28px" color="#2b6cb0" />
          <Heading size="lg">Board Project</Heading>
        </Flex>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <IconButton icon={<FaPlusCircle />} colorScheme="teal" rounded="full" fontSize="24px" onClick={() => { resetForm(); setShowForm(!showForm); }} />
        </motion.div>
      </Flex>

      {/* Form tambah/edit project */}
      <Collapse in={showForm} animateOpacity>
        <Box as="form" onSubmit={handleSubmit} bg="white" shadow="md" rounded="xl" p={6} mb={8}>
          <VStack spacing={4} align="stretch">
            <Input placeholder="Nama Project" value={title} onChange={e => setTitle(e.target.value)} required />
            <Input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
            <Textarea placeholder="Catatan..." value={notes} onChange={e => setNotes(e.target.value)} />
            <Select value={team} onChange={e => setTeam(e.target.value)}>{TEAMS.map(t => <option key={t}>{t}</option>)}</Select>
            <Flex gap={2}>
              <Button type="submit" colorScheme="teal">{editingId ? "Simpan Perubahan" : "Tambah Project"}</Button>
              {editingId && <Button colorScheme="gray" onClick={resetForm}>Batal</Button>}
            </Flex>
          </VStack>
        </Box>
      </Collapse>

      {/* Board */}
      <Flex gap={6} align="flex-start">
        {renderStatusBoard("todo", "red.50", FaTasks)}
        {renderStatusBoard("in_progress", "blue.50", FaSpinner)}
        {renderStatusBoard("done", "green.50", FaRegSmileBeam)}
      </Flex>
    </Box>
  );
}

export default Tasks;
