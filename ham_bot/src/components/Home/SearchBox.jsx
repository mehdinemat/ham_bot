"use client";

import { useState } from "react";
import {
  Box,
  Flex,
  Textarea,
  IconButton,
  Text,
  Button,
  HStack,
  Image,
} from "@chakra-ui/react";
import {
  FaPaperPlane,
  FaSmile,
  FaPaperclip,
  FaMicrophone,
} from "react-icons/fa";
import { VscSend } from "react-icons/vsc";
import { GrAttachment } from "react-icons/gr";
import { RiVoiceprintFill } from "react-icons/ri";
import { WiStars } from "react-icons/wi";
import { CiSearch } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

export default function ChatInput() {

  const navigate = useNavigate()
  const [value, setValue] = useState("");
  const maxChars = 500;

  const handleSearch=()=>{
    navigate(`/search?content=${value}`)
  }

  return (
    <Box w="100%" maxW="600px" mx="auto" mt={"40px"}>
      {/* Textarea container */}
      <Box position="relative">
        <Textarea
          bgColor={"#FFFFFDB2"}
          borderRadius={"20px"}
          value={value}
          onChange={(e) => {
            if (e.target.value.length <= maxChars) {
              setValue(e.target.value);
            }
          }}
          placeholder="جستجو..."
          h="112px"
          pl="120px" // space for send + counter
          pb="40px" // space for icons at bottom
          resize="none"
          border="1px solid #A9DAF0"
          boxShadow="
    0px 12px 25px 0px #0000000D,
    0px 46px 46px 0px #0000000A,
    0px 104px 62px 0px #00000008,
    0px 184px 74px 0px #00000003,
    0px 288px 80px 0px #00000000
  "
        />

        {/* Character counter (inside textarea, bottom-right) */}
        <Text
          position="absolute"
          top="40px"
          left="3"
          fontSize="sm"
          color={value.length >= maxChars ? "red.500" : "gray.500"}
        >
          {value.length}/{maxChars}
        </Text>

        {/* Action bar INSIDE textarea */}
        <Flex
          position="absolute"
          bottom="2"
          left="2"
          right="2"
          justify="space-between"
          align="center"
        >
          {/* Left icons */}
          <Flex gap={2}>
            <IconButton
              aria-label="Emoji"
              icon={<GrAttachment />}
              size="sm"
              variant="ghost"
            />
            <IconButton
              aria-label="Attach file"
              icon={<RiVoiceprintFill />}
              size="sm"
              variant="ghost"
            />
            <IconButton
              aria-label="Mic"
              icon={<WiStars />}
              size="sm"
              variant="ghost"
            />
          </Flex>

          {/* Send button */}
          <IconButton
            zIndex={999}
            cursor={"pointer"}
            borderRadius={"10px"}
            bgColor="#153F45"
            color={"#42E8E0"}
            fontSize={"30px"}
            icon={<CiSearch />}
            isDisabled={value.trim() === ""}
            onClick={e=>handleSearch()}
          />
        </Flex>
      </Box>
      <HStack mt={"10px"}>
        <Button
          bgColor={"#FFFFFD"}
          colorScheme="none"
          color={"#153F45"}
          borderRadius={"20px"}
          leftIcon={<Image src="/ai_icon.png" height={"20px"} />}
          boxShadow="0px 0.97px 3.87px 0px #0000000D"

        >
        معنایی
        </Button>
        <Button
          bgColor={"#FFFFFD"}
          colorScheme="none"
          color={"#153F45"}
          borderRadius={"20px"}
          leftIcon={<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.49131" y="4.95703" width="13.9081" height="13.9081" rx="4.35484" transform="rotate(-0.887777 0.49131 4.95703)" stroke="#319CAA" stroke-width="0.967742"/>
<rect x="4.74168" y="0.706785" width="13.9081" height="13.9081" rx="4.35484" transform="rotate(-0.887777 4.74168 0.706785)" stroke="#319CAA" stroke-width="0.967742" stroke-dasharray="1.94 1.94"/>
</svg>}
          boxShadow="0px 0.97px 3.87px 0px #0000000D"
        >
          مترادف
        </Button>
        <Button
          bgColor={"#FFFFFD"}
          colorScheme="none"
          color={"#153F45"}
          borderRadius={"20px"}
          boxShadow="0px 0.97px 3.87px 0px #0000000D"
        >
          عین عبارت
        </Button>
        <Button
          bgColor={"#FFFFFD"}
          colorScheme="none"
          color={"#153F45"}
          borderRadius={"20px"}
          boxShadow="0px 0.97px 3.87px 0px #0000000D"
        >
          نوع
        </Button>
      </HStack>
    </Box>
  );
}
