// src/pages/Chat.jsx
import React, { useEffect, useState } from "react";
import {
  Box,
  Flex,
  Text,
  Input,
  IconButton,
  Avatar,
  VStack,
  HStack,
  Spinner,
  Button,
  Tooltip,
} from "@chakra-ui/react";
import { FaPaperPlane, FaTrash } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Chat() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [team, setTeam] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Ambil user & team
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return navigate("/login");

        const [userRes, teamRes] = await Promise.all([
          axios.get(`${API_URL}/api/profile`, { headers: { Authorization: `Bearer ${token}` } }),
          axios.get(`${API_URL}/api/team`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        setUser(userRes.data);
        setTeam(Array.isArray(teamRes.data) ? teamRes.data : []);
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

  // Ambil pesan setiap ganti selectedUser
  useEffect(() => {
    if (!selectedUser) return;

    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API_URL}/api/chat/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const filtered = res.data.filter(
          (msg) =>
            msg.receiverId === selectedUser.id ||
            msg.receiverId === "all" ||
            (msg.senderId === selectedUser.id && msg.receiverId === user.id)
        );

        setMessages(filtered);
      } catch (err) {
        console.error("Gagal memuat chat:", err);
      }
    };

    fetchMessages();
  }, [selectedUser, user, API_URL]);

  // Kirim pesan
  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return;

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        `${API_URL}/api/chat`,
        {
          senderId: user.id,
          receiverId: selectedUser.id,
          message: newMessage,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessages((prev) => [...prev, res.data]);
      setNewMessage("");
    } catch (err) {
      console.error("Gagal mengirim pesan:", err);
    }
  };

  // Hapus pesan
  const handleDeleteMessage = async (msgId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/api/chat/${msgId}`, { headers: { Authorization: `Bearer ${token}` } });
      setMessages((prev) => prev.filter((msg) => msg.id !== msgId));
    } catch (err) {
      console.error("Gagal hapus pesan:", err);
    }
  };

  if (loading) {
    return (
      <Flex minH="100vh" align="center" justify="center">
        <Spinner size="xl" color="brand.500" />
      </Flex>
    );
  }

  return (
    <Flex minH="100vh" bg="gray.50">
      {/* Sidebar Tim */}
      <Box w="250px" bg="white" shadow="md" p={4}>
        <Text fontSize="xl" fontWeight="bold" mb={4}>
          Tim
        </Text>
        <VStack align="start" spacing={3}>
          <HStack
            p={2}
            rounded="lg"
            bg={selectedUser?.id === "all" ? "brand.100" : "transparent"}
            cursor="pointer"
            w="full"
            onClick={() => setSelectedUser({ id: "all", username: "Semua Tim" })}
            _hover={{ bg: "brand.50" }}
          >
            <Avatar size="sm" name="Semua Tim" src="/assets/default-avatar.png" />
            <Text fontWeight="medium">Semua Tim</Text>
          </HStack>

          {team.map((member) => (
            <HStack
              key={member.id}
              p={2}
              rounded="lg"
              bg={selectedUser?.id === member.id ? "brand.100" : "transparent"}
              cursor="pointer"
              w="full"
              onClick={() => setSelectedUser(member)}
              _hover={{ bg: "brand.50" }}
            >
              <Avatar
                size="sm"
                name={member.username}
                src={member.avatarUrl ? `${API_URL}${member.avatarUrl}` : "/assets/default-avatar.png"}
              />
              <Text fontWeight="medium">{member.username}</Text>
            </HStack>
          ))}
        </VStack>
        <Button mt={4} colorScheme="red" onClick={() => navigate("/dashboard")}>
          Kembali
        </Button>
      </Box>

      {/* Area Chat */}
      <Flex flex={1} direction="column" p={4}>
        {selectedUser ? (
          <>
            <Text fontSize="lg" fontWeight="bold" mb={4}>
              Chat dengan {selectedUser.username}
            </Text>
            <Box flex={1} bg="gray.100" rounded="lg" p={4} overflowY="auto" mb={4}>
              {messages.map((msg, idx) => (
                <Flex
                  key={idx}
                  justify={msg.senderId === user.id ? "flex-end" : "flex-start"}
                  mb={2}
                  align="center"
                  gap={2}
                >
                  <Box
                    bg={msg.senderId === user.id ? "brand.500" : "white"}
                    color={msg.senderId === user.id ? "white" : "black"}
                    p={2}
                    rounded="md"
                    maxW="60%"
                  >
                    {msg.message}
                  </Box>
                  {msg.senderId === user.id && (
                    <Tooltip label="Hapus pesan" placement="top">
                      <IconButton
                        icon={<FaTrash />}
                        size="sm"
                        colorScheme="red"
                        aria-label="hapus pesan"
                        onClick={() => handleDeleteMessage(msg.id)}
                      />
                    </Tooltip>
                  )}
                </Flex>
              ))}
            </Box>
            <HStack>
              <Input
                placeholder="Tulis pesan..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              />
              <IconButton
                icon={<FaPaperPlane />}
                colorScheme="brand"
                onClick={handleSendMessage}
              />
            </HStack>
          </>
        ) : (
          <Flex flex={1} align="center" justify="center">
            <Text fontSize="xl" color="gray.500">
              Pilih anggota tim untuk mulai chat
            </Text>
          </Flex>
        )}
      </Flex>
    </Flex>
  );
}

export default Chat;
