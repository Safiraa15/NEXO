import React, { useState } from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  Input,
  Button,
  InputGroup,
  InputRightElement,
  useToast,
  IconButton,
  FormControl,
  FormErrorMessage,
  Image, // tambahkan ini
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { FcGoogle } from "react-icons/fc";

// import logo
import logo from "/assets/logo2.png"; 

function Register() {
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState({
    username: "",
    email: "",
    role: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (!value.trim()) {
      setErrors((prev) => ({ ...prev, [name]: "This field is required" }));
    } else {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

    if (name === "password" && value.length < 6) {
      setErrors((prev) => ({ ...prev, password: "Password must be at least 6 characters" }));
    }

    if ((name === "confirmPassword" || name === "password") && form.confirmPassword !== value) {
      setErrors((prev) => ({ ...prev, confirmPassword: "Passwords do not match" }));
    } else if (name === "confirmPassword") {
      setErrors((prev) => ({ ...prev, confirmPassword: "" }));
    }
  };

  const handleSubmit = async () => {
    let hasError = false;
    Object.keys(form).forEach((key) => {
      if (!form[key]) {
        setErrors((prev) => ({ ...prev, [key]: "This field is required" }));
        hasError = true;
      }
    });
    if (form.password.length < 6 || form.password !== form.confirmPassword) hasError = true;
    if (hasError) return;

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        username: form.username,
        email: form.email,
        role: form.role,
        password: form.password,
      });

      if (res.status === 201) {
        toast({
          title: "Registration successful 🎉",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
        navigate("/login");
      }
    } catch (err) {
      toast({
        title: "Registration failed",
        description: err.response?.data?.message || "Server error",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const boxWidth = { base: "100%", md: "320px" };
  const boxHeight = { base: "200px", md: "450px" };

  return (
    <Flex
      minH="80vh"
      align="center"
      justify="center"
      bg="blue.50"
      px={{ base: 2, md: 6 }}
      py={{ base: 4, md: 6 }}
      flexWrap={{ base: "wrap", md: "nowrap" }}
      gap={{ base: 4, md: 6 }}
    >
      {/* Left Image */}
      <Box
        bgImage="url('/assets/Bg.png')"
        bgSize="cover"
        bgPosition="center"
        bgRepeat="no-repeat"
        rounded="2xl"
        shadow="lg"
        w={boxWidth}
        h={boxHeight}
      />

      {/* Right Form */}
      <Box
        bg="white"
        w={boxWidth}
        h={boxHeight}
        p={{ base: 4, md: 6 }}
        rounded="2xl"
        shadow="lg"
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center" // biar logo dan heading center
      >
        {/* Logo */}
        <Image src={logo} alt="Logo" boxSize="60px" mb={4} />

        <Heading size="md" mb={4} textAlign="center" color="blue.700">
          Daftar Nexo ✨
        </Heading>

        <FormControl isInvalid={errors.username} mb={2} w="full">
          <Input
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Username"
          />
          <FormErrorMessage>{errors.username}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={errors.email} mb={2} w="full">
          <Input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <FormErrorMessage>{errors.email}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={errors.role} mb={2} w="full">
          <Input
            name="role"
            value={form.role}
            onChange={handleChange}
            placeholder="Role (Employee/Manager/Admin)"
          />
          <FormErrorMessage>{errors.role}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={errors.password} mb={2} w="full">
          <InputGroup>
            <Input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
            />
            <InputRightElement>
              <IconButton
                icon={showPassword ? <ViewOffIcon /> : <ViewIcon />}
                size="sm"
                variant="ghost"
                onClick={() => setShowPassword(!showPassword)}
              />
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>{errors.password}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={errors.confirmPassword} mb={2} w="full">
          <InputGroup>
            <Input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
            />
            <InputRightElement>
              <IconButton
                icon={showConfirm ? <ViewOffIcon /> : <ViewIcon />}
                size="sm"
                variant="ghost"
                onClick={() => setShowConfirm(!showConfirm)}
              />
            </InputRightElement>
          </InputGroup>
          <FormErrorMessage>{errors.confirmPassword}</FormErrorMessage>
        </FormControl>

        <Button
          bg="blue.500"
          color="white"
          _hover={{ bg: "blue.600" }}
          mt={3}
          w="full"
          onClick={handleSubmit}
        >
          Register
        </Button>

        <Button
          mt={2}
          w="full"
          variant="outline"
          borderColor="gray.300"
          leftIcon={<FcGoogle />}
        >
          Register with Google
        </Button>

        <Text mt={2} fontSize="sm" textAlign="center">
          Already have an account?{" "}
          <Text
            as="span"
            color="blue.600"
            fontWeight="bold"
            cursor="pointer"
            onClick={() => navigate("/login")}
          >
            Login here
          </Text>
        </Text>
      </Box>
    </Flex>
  );
}

export default Register;
