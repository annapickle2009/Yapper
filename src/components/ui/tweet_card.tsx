import {
  Box,
  Text,
  HStack,
  Badge,
  Avatar,
  VStack,
} from "@chakra-ui/react";


function tweet_card({ tweet, index }): { tweet: any, index: number} {
  return (
    <Box>
            key={index}
            bg="white"
            p={5}
            borderRadius="2xl"
            boxShadow="md"
            border="1px solid"
            borderColor="black"
            >
            <HStack align="start" gap={4}>
                <Avatar.Root>
                <Avatar.Fallback name={tweet.name} />
                </Avatar.Root>

                <VStack align="stretch" gap={2} flex="1">
                <HStack justify="space-between">
                    <Box>
                    <HStack>
                        <Text fontWeight="bold" color="pink.600">
                        {tweet.name}
                        </Text>
                        <Badge colorScheme="twitter">{tweet.tag}</Badge>
                    </HStack>
                    <Text color="pink.600" fontSize="sm">
                        {tweet.username} · {tweet.time}
                    </Text>
                    </Box>
                </HStack>

                <Text color="pink.600">{tweet.text}</Text>

                <HStack gap={6} color="gray.400" fontSize="sm" pt={2}>
                    <Text>💬 {tweet.replies}</Text>
                    <Text>❤️ {tweet.likes}</Text>
                    <Text>🔁 Share</Text>
                </HStack>
            </Box>
  );
}

export default tweet_card;