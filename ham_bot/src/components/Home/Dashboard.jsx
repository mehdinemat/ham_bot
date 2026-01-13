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
import DashboardSidebar from "./DashboardSidebar";

const MotionStack = motion(Stack);

export default function Dashboard() {
  return (
    <HStack
      w="100%"
      mt="120px"
      justify="start"
      align="start"
      initial={{ opacity: 0 }} // start invisible
      animate={{ opacity: 1 }} // fade in
      transition={{ duration: 1 }} // adjust duration as needed
      h={"85%"}
      borderRadius={"50px"}
      bgColor={"#071E3A66"}
      overflow={"hidden"}
      zIndex={99999}
    >
      <DashboardSidebar />
      <VStack
        p={"30px"}
        w={"100%"}
        alignItems={"center"}
        justifyContent={"center"}
      >
        <Box as={HStack} alignItems={"center"} w={"100%"}>
          <Text color={"#93BFCC"}>داشبورد/ بارگذاری</Text>
          <Box
            border={"1px"}
            borderColor={"#FFF3BD"}
            as={HStack}
            p={"5px"}
            borderRadius={"13px"}
            bgColor={"#FFF3BD0D"}
          >
            <Text color={"#FFF3BD"} fontSize={"11px"}>
              10 نفر از دوستانت رو دعوت کن و 100 فرصت تبدیل رایگان بگیر.
            </Text>
            <Button
              borderRadius={"10px"}
              h={"23px"}
              w={"88px"}
              bgColor={"#FFF3BD"}
              fontSize={"12px"}
              color={"#243D84"}
            >
              لینک دعوت
            </Button>
          </Box>
        </Box>
        <VStack w={"388px"} mt={"35px"} h="auto" gap={"5px"}>
          <Box
            as={VStack}
            zIndex={9999}
            position="relative"
            w="100%"
            h="193px"
            alignItems={"center"}
            justifyContent={"center"}
            borderRadius="50px"
            bg="rgba(255,255,255,0.05)"
            overflow="hidden"
            cursor="pointer"
            _before={{
              content: '""',
              position: "absolute",
              top: "-0px", // بیرون زدگی برای glow
              left: "-0px",
              right: "-0px",
              bottom: "-0px",
              borderRadius: "60px",
              border: "20px solid #4050FF", // عرض دقیق 20px
              filter: "blur(15px)", // برای نرم شدن نور
              opacity: 0.6,
              transition: "all 0.3s ease",
              zIndex: 0,
              pointerEvents: "none",
            }}
            _hover={{
              _before: {
                filter: "blur(15px)",
                opacity: 0.9,
              },
            }}
          >
            <svg
              width="50px"
              height="50px"
              viewBox="0 0 22 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.8123 10.8412V20.9662M14.311 13.0687L10.7335 9.49121L7.31311 12.911"
                stroke="#D4EDFF"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M4.06228 14.3403C3.06481 13.6779 2.24264 12.7836 1.66608 11.7342C1.08951 10.6847 0.775712 9.5112 0.751514 8.31403C0.727317 7.11685 0.993442 5.93162 1.52713 4.85971C2.06082 3.7878 2.84619 2.8611 3.81607 2.15886C4.78596 1.45662 5.9115 0.99974 7.09644 0.827292C8.28137 0.654844 9.49045 0.771959 10.6203 1.16862C11.7501 1.56529 12.767 2.22969 13.5841 3.10502C14.4012 3.98036 14.9941 5.04056 15.3121 6.19498C15.6201 6.13673 15.9328 6.10655 16.2463 6.1048C17.3785 6.10874 18.4716 6.52006 19.3255 7.26356C20.1794 8.00706 20.7372 9.03307 20.8969 10.154C21.0567 11.2749 20.8076 12.4159 20.1953 13.3683C19.583 14.3207 18.6484 15.0209 17.5623 15.341"
                stroke="#D4EDFF"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <Text color={"#D4EDFF"} fontSize={"14px"}>
              فایل خود را اینجا رها کنید.
            </Text>
          </Box>
          <Box as={HStack} mt={"35px"}>
            <Text fontSize={"30px"} fontWeight={"700"} color={"#9BA9FF"}>
              فایل صوتی خود را
            </Text>
            <Text fontSize={"30px"} fontWeight={"700"} color={"#FFF3BD"}>
              بارگذاری
            </Text>
            <Text fontSize={"30px"} fontWeight={"700"} color={"#9BA9FF"}>
              کنید.
            </Text>
          </Box>
          <Box as={HStack} gap={"4px"}>
            <Text color={"#D4EDFF"} fontSize={"14px"} fontWeight={"300"}>
              فرمت فایل شما باید mp3 باشد و حجم آن کمتر از
            </Text>
            <Text color={"#D4EDFF"} fontSize={"14px"} fontWeight={"500"}>
              40مگابایت
            </Text>
            <Text color={"#D4EDFF"} fontSize={"14px"} fontWeight={"300"}>
              باشد.
            </Text>
          </Box>
          <Box as={HStack} gap={"4px"}>
            <Text color={"#D4EDFF"} fontSize={"14px"} fontWeight={"500"}>
              بزودی قابلیت ظبط صدا نیز اضافه خواهد شد.
            </Text>
          </Box>
          <HStack
            alignItems={"center"}
            justifyContent={"center"}
            mt={"100px"}
            gap={"40px"}
          >
            <Box
              as={VStack}
              zIndex={999}
              role="group"
              alignItems={"center"}
              mt={"30px"}
              w={"100px"}
              gap={"20px"}
            >
              <IconButton
                transition="all 0.4s ease"
                _groupHover={{ bgColor: "none", marginTop: "-30px" }}
                icon={
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.00098 5L19 18.9991"
                      stroke="#D4EDFF"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M5.00009 18.9991L18.9991 5"
                      stroke="#D4EDFF"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                }
                borderRadius={"50%"}
                variant={"outline"}
              />
              <Text
                color={"#D4EDFF"}
                visibility="hidden"
                _groupHover={{ visibility: "visible" }}
                fontWeight={"300"}
              >
                برگشت
              </Text>
            </Box>
            <Box
              as={Stack}
              justifyContent={"center"}
              alignItems={"center"}
              zIndex={999}
              w="80px"
              h="80px"
              borderRadius="50%" // optional, Figma might have a radius
              opacity={1}
              bg="linear-gradient(215.97deg, #8563ED 33.29%, #4050FF 93.2%)"
              boxShadow="0px 8.55px 29.92px 0px #4050FF"
              // mt={"100px"}
              transition="all 0.4s ease"
              _hover={{
                boxShadow: "0px 20.55px 29.92px 0px #4050FF",
                marginTop: "-15px",
              }}
              cursor={"pointer"}
            >
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M24 31C28.42 31 32 27.42 32 23V12C32 7.58 28.42 4 24 4C19.58 4 16 7.58 16 12V23C16 27.42 19.58 31 24 31Z"
                  stroke="#D4EDFF"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M8.69995 19.3V22.7001C8.69995 31.14 15.56 38 24 38C32.44 38 39.2999 31.14 39.2999 22.7001V19.3"
                  stroke="#D4EDFF"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M21.22 12.86C23.02 12.2 24.98 12.2 26.78 12.86"
                  stroke="#D4EDFF"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M22.4 17.1C23.46 16.82 24.56 16.82 25.62 17.1"
                  stroke="#D4EDFF"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M24 38V44"
                  stroke="#D4EDFF"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </Box>
            <Box
              as={VStack}
              alignItems={"center"}
              justifyContent={"center"}
              zIndex={999}
              role="group"
              w={"100px"}
              mt={"30px"}
              gap={"20px"}
            >
              <IconButton
                _groupHover={{ bgColor: "none", marginTop: "-30px" }}
                transition="all 0.4s ease"
                icon={
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19 10.5V10C19 6.229 19 4.343 17.828 3.172C16.656 2.001 14.771 2 11 2C7.229 2 5.343 2 4.172 3.172C3.001 4.344 3 6.229 3 10V14.5C3 17.787 3 19.431 3.908 20.538C4.07467 20.7407 4.25933 20.9253 4.462 21.092C5.57 22 7.212 22 10.5 22M7 7H15M7 11H11"
                      stroke="#D4EDFF"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M18 18.5L16.5 17.95V15.5M12 17.5C12 18.0909 12.1164 18.6761 12.3425 19.2221C12.5687 19.768 12.9002 20.2641 13.318 20.682C13.7359 21.0998 14.232 21.4313 14.7779 21.6575C15.3239 21.8836 15.9091 22 16.5 22C17.0909 22 17.6761 21.8836 18.2221 21.6575C18.768 21.4313 19.2641 21.0998 19.682 20.682C20.0998 20.2641 20.4313 19.768 20.6575 19.2221C20.8836 18.6761 21 18.0909 21 17.5C21 16.3065 20.5259 15.1619 19.682 14.318C18.8381 13.4741 17.6935 13 16.5 13C15.3065 13 14.1619 13.4741 13.318 14.318C12.4741 15.1619 12 16.3065 12 17.5Z"
                      stroke="#D4EDFF"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                }
                borderRadius={"50%"}
                variant={"outline"}
              />
              <Text
                color={"#D4EDFF"}
                visibility="hidden"
                _groupHover={{ visibility: "visible" }}
                fontWeight={"300"}
                whiteSpace={"nowrap"}
              >
                فایل های قبلی
              </Text>
            </Box>
          </HStack>
        </VStack>
      </VStack>
    </HStack>
  );
}
