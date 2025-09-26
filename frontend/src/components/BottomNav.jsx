import { Flex, Icon } from "@chakra-ui/react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaTasks,
  FaCalendarAlt,
  FaUsers,
  FaFolderOpen,
} from "react-icons/fa";

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { to: "/dashboard", label: "Home", icon: FaHome },
    { to: "/dashboard/tasks", label: "Tasks", icon: FaTasks },
    { to: "/dashboard/schedules", label: "Schedule", icon: FaCalendarAlt },
    { to: "/dashboard/activities", label: "Activities", icon: FaUsers },
    { to: "/dashboard/docs", label: "Documents", icon: FaFolderOpen },
  ];

  return (
    <Flex
      position="fixed"
      bottom={0}
      left={0}
      w="100%"
      bg="white"
      borderTop="1px solid"
      borderColor="gray.200"
      justify="space-around"
      py={2}
      zIndex={1000}
    >
      {navItems.map((item) => {
        const isActive = location.pathname === item.to;
        return (
          <Link key={item.to} to={item.to}>
            <Flex
              direction="column"
              align="center"
              fontSize="sm"
              color={isActive ? "gray.800" : "gray.500"}
            >
              <Icon as={item.icon} />
              {item.label}
            </Flex>
          </Link>
        );
      })}
    </Flex>
  );
}
