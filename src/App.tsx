import {
  Box,
  Container,
  Heading,
  Text,
  Input,
  Button,
  VStack,
} from "@chakra-ui/react";

import tweet_card from "./components/tweet_card";

function App() {
  const tweets = [
  {
    name: "Maya Johnson",
    username: "@maya_codes",
    time: "2m",
    text: "Just got my Vite app running with Chakra UI. The hardest part was realizing components are just fancy building blocks.",
    likes: 14,
    replies: 3,
    tag: "Web Dev",
  },
  {
    name: "Ethan Brooks",
    username: "@ethanbuilds",
    time: "12m",
    text: "Today I learned that a Stack is basically a cleaner way to organize stuff on a page without fighting CSS forever.",
    likes: 22,
    replies: 5,
    tag: "Chakra",
  },
  {
    name: "Ava Smith",
    username: "@ava_secure",
    time: "25m",
    text: "Hardcoding data first actually makes sense. Get the page looking right, then connect real data later.",
    likes: 31,
    replies: 8,
    tag: "Cyber 301",
  },
];

  return (
  <Box bg="pink" minH="100vh" py={8}>
    <Container maxW="650px">
      <VStack gap={5} align="stretch">
        <Box bg="white" p={6} borderRadius="2xl" boxShadow="md">
          <Heading size="lg" color="pink.600">
            Yapper
          </Heading>
          <Text color="gray.400" mt={2}>
            A simple Twitter clone built with Vite and Chakra UI.
          </Text>
        </Box>
        <Box bg="white" p={5} borderRadius="2xl" boxShadow="md">
          <VStack gap={3} align="stretch">
            <Text fontWeight="bold" color="pink.600">
              Create a post
            </Text>
            <Input
              placeholder="What's happening?"
              bg="white"
              borderColor="white"
              color="white"
            />
            <Button colorScheme="twitter" alignSelf="flex-end">
              Yap
            </Button>
          </VStack>
        </Box>
        {tweets.map((tweet, index) => (
            tweets.map({ tweet, index })
        ))}
      </VStack>
    </Container>
  </Box>
);
}

export default App;