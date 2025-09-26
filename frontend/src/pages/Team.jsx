import React, { useEffect, useState } from "react";
import {
  Box,
  Heading,
  SimpleGrid,
  Avatar,
  Text,
  Flex,
  Spinner,
  Badge,
  VStack,
} from "@chakra-ui/react";
import axios from "axios";

function Team() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API_URL}/api/team`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTeam(res.data);
      } catch (err) {
        console.error("❌ Gagal ambil data tim:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, [API_URL]);

  if (loading) {
    return (
      <Flex align="center" justify="center" minH="70vh">
        <Spinner size="xl" color="blue.500" />
      </Flex>
    );
  }

  return (
    <Box p={8} bgGradient="linear(to-br, gray.50, white)" minH="100vh">
      <Heading
        size="xl"
        mb={8}
        textAlign="center"
        color="blue.600"
        fontWeight="extrabold"
      >
        Tim Kami 👥
      </Heading>

      <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing={8}>
        {team.map((member) => (
          <Box
            key={member.id}
            bg="white"
            shadow="lg"
            rounded="2xl"
            p={6}
            transition="all 0.3s"
            _hover={{
              transform: "translateY(-6px) scale(1.03)",
              shadow: "2xl",
              bg: "blue.50",
            }}
          >
            <VStack spacing={3}>
              <Avatar
                name={member.username}
                size="xl"
                bg="blue.500"
                color="white"
              />
              <Text fontWeight="bold" fontSize="lg" color="gray.800">
                {member.username}
              </Text>
              <Text fontSize="sm" color="gray.600">
                {member.email}
              </Text>
              <Badge
                colorScheme={
                  member.role === "admin"
                    ? "red"
                    : member.role === "manager"
                    ? "purple"
                    : "blue"
                }
                px={3}
                py={1}
                rounded="full"
                fontSize="0.8em"
              >
                {member.role}
              </Badge>
            </VStack>
          </Box>
        ))}
      </SimpleGrid>
    </Box>
  );
}

export default Team;
