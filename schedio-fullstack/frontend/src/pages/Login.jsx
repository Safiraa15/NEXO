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
  Image, // import Image dari Chakra UI
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
import { FcGoogle } from "react-icons/fc";

// import logo
import logo from "/assets/logo2.png"; // sesuaikan path-nya

function Login() {
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (!value.trim()) {
      setErrors((prev) => ({ ...prev, [name]: "This field is required" }));
    } else {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async () => {
    if (!form.email || !form.password) return;

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);

      toast({
        title: "Login successful 🎉",
        status: "success",
        duration: 2000,
        isClosable: true,
      });

      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 500);
    } catch (err) {
      toast({
        title: "Login failed",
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
        alignItems="center" // supaya logo dan heading center
      >
        {/* Logo */}
        <Image src={logo} alt="Logo" boxSize="60px" mb={4} />

        <Heading size="md" mb={4} textAlign="center" color="blue.700">
          Welcome Back 👋
        </Heading>

        <FormControl isInvalid={errors.email} mb={3} w="full">
          <Input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <FormErrorMessage>{errors.email}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={errors.password} mb={3} w="full">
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

        <Button
          bg="blue.500"
          color="white"
          _hover={{ bg: "blue.600" }}
          mt={3}
          w="full"
          onClick={handleSubmit}
        >
          Login
        </Button>

        <Button
          mt={2}
          w="full"
          variant="outline"
          borderColor="gray.300"
          leftIcon={<FcGoogle />}
        >
          Login with Google
        </Button>

        <Text mt={2} fontSize="sm" textAlign="center">
          Don't have an account?{" "}
          <Text
            as="span"
            color="blue.600"
            fontWeight="bold"
            cursor="pointer"
            onClick={() => navigate("/register")}
          >
            Register here
          </Text>
        </Text>
      </Box>
    </Flex>
  );
}

export default Login;
