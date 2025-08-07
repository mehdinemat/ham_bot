import { Box, Flex, Input, IconButton, Text, Spinner, Avatar, Textarea } from "@chakra-ui/react";
import { FiSend } from "react-icons/fi";
import { useRef, useState, useEffect } from "react";
import { IoArrowUpSharp, IoCopy } from "react-icons/io5";
import { IoCopyOutline } from "react-icons/io5";

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { sender: "user", text: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    // Simulated AI response
    setTimeout(() => {
      const reply = "🤖 پاسخ شبیه‌سازی‌شده از سمت چت‌بات...";
      setMessages([...newMessages, { sender: "bot", text: reply }]);
      setLoading(false);
    }, 1000);
  };

  return (
    <Flex direction="column" h="80vh">
      {/* پیام‌ها */}
      <Box
        flex="1"
        overflowY="auto"
        mb={4}
        px={3}
        py={2}
      >
        {messages.map((msg, i) => (
          <Flex key={i} justify={msg.sender === "user" ? "flex-end" : "space-between"} mb={2} w={'100%'} >
            
            <Flex
              maxW="80%"
              px={4}
              py={2}
              style={
                msg.sender === "user"
                  ? {
                    background: 'linear-gradient(169.5deg, #FFFFFF 25.51%, #E5E0FF 158.51%)',
                    boxShadow: '0px 1px 4px 0px #0000000D',
                    border: '0.3px solid #D9D9D9',
                  }
                  : { background: 'none' }
              }
              // bg={msg.sender === "user" ? "blue.500" : "none"}
              color={msg.sender === "user" ? "black" : "black"}
              borderRadius="lg"
              fontSize="sm"
              whiteSpace="pre-wrap"
            >
              {msg.text}
            </Flex>
            {msg.sender !== "user" && <IconButton icon={<IoCopyOutline />} variant={'ghost'}  color={'#545AEA'}/>}
          </Flex>
        ))
        }
        {
          loading && (
            <Flex justify="flex-start" align="center" mt={2}>
              <Spinner size="sm" color="gray.500" />
              <Text fontSize="sm" ml={2}>
                چت‌بات در حال پاسخ دادن است...
              </Text>
            </Flex>
          )
        }
        <div ref={messagesEndRef} />
      </Box >

      {/* اینپوت چت */}
      < Box as="form" onSubmit={(e) => { e.preventDefault(); sendMessage(); }}>
        <Flex
          border="1px solid"
          borderColor="gray.300"
          borderRadius="lg"
          px={3}
          py={2}
          bg="white"
          align="center"
        >
          <Textarea
            placeholder="پیامت را بنویس..."
            resize="none"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            variant="unstyled"
            flex="1"
            fontSize="sm"
          />
          <IconButton
            icon={<IoArrowUpSharp />}
            onClick={sendMessage}
            bgColor="black"
            color={'white'}
            aria-label="send"
            ml={2}
            borderRadius={'50%'}
          />
        </Flex>
      </Box >
    </Flex >
  );
};

export default ChatBot;
