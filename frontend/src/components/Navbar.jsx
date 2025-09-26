import { Flex, VStack, Text, Box, Icon } from "@chakra-ui/react";
import {
  FaHome,
  FaCalendarAlt,
  FaCheckSquare,
  FaUsers,
  FaUser,
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { icon: FaHome, label: "Home", to: "/dashboard" },
    { icon: FaCalendarAlt, label: "Jadwal", to: "/schedules" },
    { icon: FaCheckSquare, label: "Tugas", to: "/tasks" },
    { icon: FaUsers, label: "Kegiatan", to: "/activities" },
    { icon: FaUser, label: "Profil", to: "/profile" },
  ];

  return (
    <Flex
      position="fixed"
      bottom="0"
      left="0"
      right="0"
      bg="white"
      borderTop="1px solid"
      borderColor="gray.200"
      justify="space-around"
      align="center"
      py={3}
      zIndex="1000"
      shadow="sm"
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.to;

        return (
          <VStack
            as={Link}
            to={item.to}
            key={item.label}
            spacing={1}
            align="center"
            justify="center"
            position="relative"
            fontSize="sm"
            color={isActive ? "white" : "gray.600"}
          >
            <Box
              bg={isActive ? "pink.500" : "transparent"}
              px={4}
              py={2}
              rounded="xl"
              display="flex"
              alignItems="center"
              justifyContent="center"
              transition="all 0.2s"
            >
              <Icon as={item.icon} boxSize={5} />
            </Box>
            <Text fontSize="xs" fontWeight={isActive ? "semibold" : "normal"}>
              {item.label}
            </Text>
            {isActive && (
              <Box
                w="2"
                h="2"
                bg="pink.500"
                rounded="full"
                position="absolute"
                top="-1"
              />
            )}
          </VStack>
        );
      })}
    </Flex>
  );
}
