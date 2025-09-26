import React, { useEffect, useState } from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  Spinner,
  Button,
  Avatar,
  VStack,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import ProfileForm from "../components/ProfileForm";

function Profile() {
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const toast = useToast();

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(res.data);
    } catch (err) {
      console.error("Gagal ambil profile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading)
    return (
      <Flex minH="100vh" align="center" justify="center" bg="brand.50">
        <Spinner size="xl" color="brand.500" />
      </Flex>
    );

  return (
    <Box
      p={8}
      bgGradient="linear(to-br, brand.50, brand.100)"
      minH="100vh"
    >
      {/* Header Card */}
      <Flex
        bg="white"
        color="brand.700"
        p={6}
        rounded="2xl"
        justify="space-between"
        align="center"
        boxShadow="lg"
        backdropFilter="blur(8px)"
      >
        <Flex align="center" gap={4}>
          <Avatar
            name={profile?.username || "User"}
            size="xl"
            bg="accent.100"
            color="white"
            src={
              profile?.avatarUrl
                ? `http://localhost:5000${profile.avatarUrl}`
                : undefined
            }
          />

          <Box>
            <Heading
              fontSize="2xl"
              bgGradient="linear(to-r, brand.500, brand.700)"
              bgClip="text"
            >
              {profile?.username}
            </Heading>
            <Text fontSize="sm" color="gray.500">
              {profile?.email}
            </Text>
          </Box>
        </Flex>
        <Button
          bgGradient="linear(to-r, brand.400, brand.600)"
          color="white"
          _hover={{
            bgGradient: "linear(to-r, brand.500, brand.700)",
            transform: "scale(1.05)",
          }}
          rounded="full"
          onClick={() => setEditing(true)}
        >
          Edit Profil
        </Button>
      </Flex>

      {/* Bio Card */}
      <Box
        bg="white"
        p={6}
        rounded="2xl"
        mt={6}
        boxShadow="md"
        border="1px solid"
        borderColor="gray.100"
        backdropFilter="blur(8px)"
      >
        <Heading size="md" color="brand.600">
          Bio
        </Heading>
        <VStack align="start" mt={4} spacing={3} fontSize="md" color="gray.700">
          <Text>{profile?.bio || "Belum ada bio"}</Text>
        </VStack>
      </Box>

      {/* Form Edit */}
      {editing && (
        <ProfileForm
          profile={profile}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            fetchProfile(); // refresh data
            toast({
              title: "Profil berhasil diperbarui",
              status: "success",
              duration: 3000,
              isClosable: true,
            });
          }}
        />
      )}
    </Box>
  );
}

export default Profile;
