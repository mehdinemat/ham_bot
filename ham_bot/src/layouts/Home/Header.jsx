import React, { useContext, useEffect, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Image,
  Stack,
  Text,
  VStack,
  chakra,
  Container,
} from "@chakra-ui/react";
import { keyframes } from "@emotion/react";
import { motion } from "framer-motion";
import Services from "../../components/Home/Services";
import Dashboard from "../../components/Home/Dashboard";
import { AppContext } from "../../components/Layout";

const MotionImage = chakra(motion.img);
const MotionStack = motion(Stack);
const rotateSlow = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const Header = () => {
  const { step, setStep, isExpanded, setIsExpanded } = useContext(AppContext);

  const handleChangePage = () => {
    setIsExpanded((prev) => !prev); // toggle
    if (step == "home") {
      setTimeout(() => {
        setStep("services");
      }, [500]);
    } else {
      setStep("home");
    }
  };
  useEffect(() => {
    console.log(step, isExpanded);
  }, [step, isExpanded]);
  return (
    <VStack justify="center" align="center" position={"relative"} w={"100%"}>
      {step == "home" ? (
        <MotionStack
          w="100%"
          position="relative"
          justify="center"
          align="center"
          initial={false} // avoid automatic initial animation
          animate={
            !isExpanded
              ? { y: 0, opacity: 1 } // come down to normal place
              : { y: -200, opacity: 0 } // move up and fade out
          }
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <MotionImage
            src="/header_bg.png"
            position="absolute"
            top={"-30px"} // عدد → px خودکار
            animation={!isExpanded && `${rotateSlow} 120s linear infinite`}
            initial={{ width: 586, height: 586, opacity: 1 }}
            animate={
              isExpanded
                ? { width: 2000, height: 2000, opacity: 0, top: "-500px" }
                : { width: 546, height: 526, opacity: 1 }
            }
            transition={{
              width: { duration: 8, ease: "easeInOut" },
              height: { duration: 8, ease: "easeInOut" },
              opacity: { duration: 1, ease: "easeInOut" },
            }}
          />

          <Image
            src="/header_logo2.png"
            width="152px"
            height="162px"
            mt="150px"
          />
          <Stack
            backdropFilter="blur(2px)"
            WebkitBackdropFilter="blur(2px)"
            px={4}
            py={8}
            mt={"10px"}
            w="530px"
            maskImage="
    linear-gradient(to right, transparent, black 15%, black 85%, transparent),
    linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)
  "
            WebkitMaskImage="
    linear-gradient(to right, transparent, black 15%, black 85%, transparent),
    linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)
  "
            alignItems={"center"}
            justifyContent={"center"}
          >
            <HStack>
              <Text color={"white"} fontSize={"41px"}>
                هوش مصنوعی
              </Text>
              <Text
                color={"#FFF3BD"}
                fontSize={"41px"}
                bgColor={"#172577"}
                borderRadius={"20px"}
                px={"5px"}
              >
                هـمبات‌AI
              </Text>
            </HStack>
            <HStack>
              <Text color={"white"} fontSize={"41px"}>
                یک
              </Text>
              <Text
                color={"#FFF3BD"}
                fontSize={"41px"}
                bgColor={"#172577"}
                borderRadius={"20px"}
                px={"5px"}
              >
                دسـتیار
              </Text>
              <Text color={"white"} fontSize={"41px"}>
                سـریع و باهـوش
              </Text>
            </HStack>
          </Stack>
          <Button
            bgColor={"#4050FF"}
            color={"#E8F4FF"}
            fontWeight={"500"}
            height={"51px"}
            width={"229px"}
            borderRadius={"20px"}
            mt={"43px"}
            fontSize={"20px"}
            onClick={(e) => handleChangePage()}
            zIndex={999999}
          >
            رایگان شروع کن
          </Button>
        </MotionStack>
      ) : step == "services" ? (
        <Container
          maxW={{
            base: "650px",
            md: "950px",
            lg: "900px",
            xl: "950px",
            "2xl": "1200px",
          }}
        >
          <Services setStep={setStep} />
        </Container>
      ) : (
        <Container
          maxW={{
            base: "650px",
            md: "950px",
            lg: "900px",
            xl: "950px",
            "2xl": "1200px",
          }}
          overflow={"hidden"}
          h={"calc( 100vh - 50px )"}
        >
          <Dashboard />
        </Container>
      )}
      <Image
        mt={{ base: "30px", md: "-40px" }}
        src="/header_bg2.png"
        width="200%"
        height="150vh"
        position="absolute"
        objectFit="cover"
        filter="blur(20px)" // <-- blur the image
      />

      {/* <Image src="/search_info.png" w={"530px"} /> */}
    </VStack>
  );
};

export default Header;
