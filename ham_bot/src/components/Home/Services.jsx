"use client";
import { motion } from "framer-motion";

import {
  Box,
  Button,
  Grid,
  GridItem,
  HStack,
  IconButton,
  Image,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
const MotionStack = motion(Stack);

const rotateThenMove = keyframes`
  0% {
    transform: translateX(0) rotate(0deg);
    opacity: 1;
  }
  50% {
    transform: translateX(0) rotate(-45deg);
    opacity: 1;
  }
  100% {
    transform: translateX(-180px) rotate(-45deg);
    opacity: 0;
  }
`;

export default function Services({ setStep }) {
  return (
    <MotionStack
      w="100%"
      mt="120px"
      justify="start"
      align="center"
      initial={{ opacity: 0 }} // start invisible
      animate={{ opacity: 1 }} // fade in
      transition={{ duration: 1 }} // adjust duration as needed
    >
      <HStack>
        <svg
          width="38"
          height="47"
          viewBox="0 0 38 47"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M22 33L23.4588 26.6642C24.4481 22.3724 27.6944 19.0246 31.8562 18.0044L38 16.5L31.8562 14.9956C27.6944 13.9754 24.4481 10.6276 23.4588 6.33578L22 0L20.5412 6.33578C19.5519 10.6276 16.3056 13.9754 12.1438 14.9956L6 16.5L12.1438 18.0044C16.3056 19.0246 19.5519 22.3724 20.5412 26.6642L22 33Z"
            fill="#9BA9FF"
          />
          <path
            d="M8.5 47L9.27499 43.7361C9.80057 41.5252 11.5252 39.8006 13.7361 39.275L17 38.5L13.7361 37.725C11.5252 37.1994 9.80057 35.4748 9.27499 33.2639L8.5 30L7.72501 33.2639C7.19943 35.4748 5.47485 37.1994 3.26389 37.725L0 38.5L3.26389 39.275C5.47485 39.8006 7.19943 41.5252 7.72501 43.7361L8.5 47Z"
            fill="#9BA9FF"
          />
        </svg>
        <Text color={"white"} fontWeight={"600"} fontSize={"49px"}>
          خدمات
        </Text>
      </HStack>
      <Grid templateColumns="repeat(3, 1fr)" gap={"40px"} zIndex={999}>
        {[...Array(6)].map((_, i) => (
          <GridItem key={i}>
            <Box
              w="370px"
              h="262px"
              bgColor="#243D84BF"
              borderRadius="70px"
              boxShadow={`
        0px 15px 34px 0px #0000001A,
        0px 62px 62px 0px #00000017,
        0px 139px 83px 0px #0000000D,
        0px 247px 99px 0px #00000003,
        0px 386px 108px 0px #00000000
      `}
              p="35px"
              onClick={(e) => setStep("dashboard")}
              cursor={"pointer"}
              role="group"
            >
              <VStack>
                <HStack w="100%" justifyContent="start" gap="25px">
                  <Image src="/sound_convert.png" w="36px" h="31px" />
                  <Text color="#D4EDFF" fontSize="30px">
                    تبـدیل صوت به متن
                  </Text>
                </HStack>
                <VStack w="100%" alignItems="start" gap="20px">
                  <Text color="#D4EDFF">
                    اینجا مکتوب کردن صوت یا گفته‌های خود فقط چند ثانیه زمان
                    میبره، کافیه صوت خود را ضبط یا آپلود کنید.
                  </Text>
                  <Box position="relative" role="group" w="100%">
                    <IconButton
                      variant="ghost"
                      aria-label="arrow"
                      position="absolute"
                      transition="none"
                      _hover={{ bg: "transparent" }}
                      _groupHover={{
                        animation: `${rotateThenMove} 0.7s ease forwards`,
                      }}
                      icon={
                        <svg
                          width="26"
                          height="26"
                          viewBox="0 0 26 26"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M24.7087 24.7086L1.89235 1.89232C1.32124 2.46367 1.0003 3.23837 1.00004 4.04622L1.00004 20.398M20.398 1.00001L4.04624 1.00001C3.23869 1.00103 2.46455 1.32247 1.89378 1.89376"
                            stroke="#9BA9FF"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      }
                    />
                    <Button
                      opacity={0}
                      pointerEvents="none"
                      transform="scaleX(0)"
                      transformOrigin="right"
                      transition="
    opacity 0.3s ease 0.5s,
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) 0.5s
  "
                      _groupHover={{
                        opacity: 1,
                        transform: "scaleX(1)",
                        pointerEvents: "auto",
                      }}
                      height="52px"
                      w="100%"
                      borderRadius="25px"
                      bgColor="#FFF3BD"
                      color="#243D84"
                      rightIcon={
                        <svg
                          width="35"
                          height="30"
                          viewBox="0 0 35 30"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M33.2672 14.7164L0.999999 14.7164C1.00017 15.5243 1.32103 16.299 1.89208 16.8704L13.4545 28.4329M13.4545 0.999981L1.89208 12.5624C1.32177 13.1342 1.00167 13.9089 1.00203 14.7164"
                            stroke="#243D84"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      }
                    >
                      رایگان شروع کن
                    </Button>
                  </Box>
                </VStack>
              </VStack>
            </Box>
          </GridItem>
        ))}
      </Grid>
    </MotionStack>
  );
}
