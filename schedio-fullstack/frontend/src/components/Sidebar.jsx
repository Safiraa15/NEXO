import { VStack, Button } from "@chakra-ui/react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <VStack
      bg="brand.500"
      color="white"
      minW="200px"
      h="100vh"
      p={4}
      spacing={4}
      align="stretch"
    >
      <Button as={Link} to="/dashboard/tasks" colorScheme="whiteAlpha" variant="ghost">
        Tasks
      </Button>
      <Button as={Link} to="/dashboard/schedules" colorScheme="whiteAlpha" variant="ghost">
        Schedules
      </Button>
      <Button as={Link} to="/dashboard/activities" colorScheme="whiteAlpha" variant="ghost">
        Activities
      </Button>
      <Button as={Link} to="/dashboard/docs" colorScheme="whiteAlpha" variant="ghost">
        Docs
      </Button>
      <Button as={Link} to="/dashboard/profile" colorScheme="whiteAlpha" variant="ghost">
        Profile
      </Button>
    </VStack>
  );
}
