import React, { useState, useEffect } from "react";
import {
  Box,
  Input,
  Button,
  Text,
  Avatar,
  useToast,
  VStack,
} from "@chakra-ui/react";
import axios from "axios";

function ProfileForm({ onSaved }) {
  const [profile, setProfile] = useState({});
  const [avatarFile, setAvatarFile] = useState(null);
  const toast = useToast();
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProfile(res.data))
      .catch((err) => console.error(err));
  }, [token]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setAvatarFile(e.target.files[0]);
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("bio", profile.bio || "");
      if (avatarFile) formData.append("avatar", avatarFile);

      await axios.put("http://localhost:5000/api/profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast({
        title: "Profil berhasil diperbarui",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      if (onSaved) onSaved();
    } catch (err) {
      console.error("❌ Save profile error:", err.response?.data || err.message);
      toast({
        title: "Error",
        description: err.response?.data?.error || "Gagal update profil",
        status: "error",
      });
    }
  };

  return (
    <Box bg="gray.700" color="white" p={6} rounded="2xl" boxShadow="xl" mt={6}>
      <Text fontSize="2xl" fontWeight="bold" color="yellow.400" mb={4}>
        Edit Profil
      </Text>

      {/* Avatar dari database */}
      <Avatar
        name={profile?.username || "User"}
        src={profile?.avatarUrl ? `http://localhost:5000${profile.avatarUrl}` : ""}
        size="xl"
        mb={6}
      />

      <VStack spacing={3}>
        {/* Upload foto */}
        <Input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          bg="white"
          color="black"
        />

        {/* Bio */}
        <Input
          bg="white"
          color="black"
          name="bio"
          value={profile.bio || ""}
          onChange={handleChange}
          placeholder="Bio"
        />
      </VStack>

      <Button
        mt={6}
        w="full"
        bg="yellow.400"
        _hover={{ bg: "yellow.500" }}
        color="black"
        onClick={handleSave}
      >
        Simpan
      </Button>
    </Box>
  );
}

export default ProfileForm;
