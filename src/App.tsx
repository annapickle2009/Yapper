import React, { useEffect, useState } from "react";
import { supabase } from "./utils/supabase";
import type { Tweet } from "./types/tweet";
import {
  Badge,
  Box,
  Button,
  Container,
  Heading,
  HStack,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";

function App() {
  // tweets is the current list of tweets on the page
  // setTweets is how React updates the list of tweets
  // we start with empty array
  const [tweets, setTweets] = useState<Tweet[]>([]);
  useEffect(() => {
  async function load() {
    const { data, error } = await supabase
      .from("tweets")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setTweets(data || []);
  }

  load();
  }, []);
  // input is what is currently typed in the box
  // setInput is how react updates it
  const [input, setInput] = useState(" ");
  // what happens when user clicks yap button
  const handleYap = () => {
    // if input is empty, stop
    if(!input.trim()) return;

    const newTweet: Tweet ={
      id: Date.now(),
      name: "guest",
      username: "@guest",
      createdAt: new Date().toISOString(),
      text: input.trim(),
      likes: 0,
      replies: 0,
    }
    // put new tweet first then copy old tweets
    setTweets([newTweet, ...tweets]);
    setInput("");
  }

    // Save the current time once during this render.
  const currentTime = new Date().toISOString();

  // Helper function that turns a date into "now", "2m", "3h", or "2d".
  const timeAgo = (iso?: string) => {
    if (!iso) return "now";
    const diff = new Date(currentTime).getTime() - new Date(iso).getTime();
    const sec = Math.floor(diff / 1000);
    if (sec < 60) return "now";
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}m`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h`;
    const day = Math.floor(hr / 24);
    return `${day}d`;
  };

  return (
    <Box bg="pink.300" minH="100vh" py={8}>
      <Container maxW="650px">
        <VStack gap={5} align="stretch">
          <Box bg="pink.500" p={6} borderRadius="2xl" boxShadow="md">
            <Heading size="lg" color="white">
              Yapper
            </Heading>
            <Text color="white" mt={2}>
              A simple Twitter-style homepage built with React and Chakra UI.
            </Text>
          </Box>

          <Box bg="pink.500" p={5} borderRadius="2xl" boxShadow="md">
            <VStack gap={3} align="stretch">
              <Text fontWeight="bold" color="white">
                Create a post
              </Text>
              <Input
                placeholder="What's happening?"
                bg="pink.300"
                borderColor="white"
                color="white"
                value={input}
                // every time the user types, update input
                onChange = {(userText) => setInput(userText.target.value)}
              />
              <Button alignSelf="flex-end" bg="pink.600" color="white"
              onClick={handleYap}
              >
                Yap
              </Button>
            </VStack>
          </Box>

          {tweets.map((tweet) => (
            <Box
              key={tweet.username}
              bg="pink.500"
              p={5}
              borderRadius="2xl"
              boxShadow="md"
              border="1px solid"
              borderColor="white"
            >
              <VStack align="stretch" gap={3}>
                <HStack justify="space-between" align="start">
                  <Box>
                    <HStack>
                      <Text fontWeight="bold" color="white">
                        {tweet.name}
                      </Text>
                      <Badge colorPalette="blue">{tweet.tag}</Badge>
                    </HStack>
                    <Text color="gray.400" fontSize="sm">
                      {tweet.username} · {timeAgo(tweet.createdAt)}
                    </Text>
                  </Box>
                </HStack>

                <Text color="white">{tweet.text}</Text>

                <HStack gap={6} color="gray.400" fontSize="sm">
                  <Text>💬 {tweet.replies ?? 0}</Text>
                  <Text>❤️ {tweet.likes ?? 0}</Text>
                  <Text>🔁 Share</Text>
                </HStack>
              </VStack>
            </Box>
          ))}
        </VStack>
      </Container>
    </Box>
  );
}

export default App;