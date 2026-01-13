import {
  Box,
  Flex,
  Text,
  Button,
  HStack,
  IconButton,
  VStack,
  Container,
  Image,
} from "@chakra-ui/react";
import { CiSearch } from "react-icons/ci";
import { IoBookOutline } from "react-icons/io5";
import { MdVoiceChat } from "react-icons/md";
import { GoHome } from "react-icons/go";
import { IoBookmarksOutline } from "react-icons/io5";
import { AiOutlineMenu } from "react-icons/ai";

const menuList = [
  { title: "صفحه اصلی", icon: <GoHome /> },
  { title: "جستجو", icon: <CiSearch /> },
  { title: "کتابخانه", icon: <IoBookOutline /> },
  { title: "چت بات", icon: <MdVoiceChat /> },
];

const Header = () => {
  return (
    <Box
      as={VStack}
      bg="linear-gradient(
    180deg,
    rgba(243, 208, 166, 0) 30.28%,
    rgba(245, 217, 192, 0.7) 100%
  )"
      backdropFilter="blur(333px)"
      sx={{
        WebkitBackdropFilter: "blur(333px)",
      }}
      h={"410px"}
    >
      <HStack
        as={Container}
        h={"100%"}
        maxW={"100%"}
        gap={"40px"}
        overflowX={"hidden"}
        justifyContent={"space-between"}
      >
        <Image src="/haditha_logo.png" w={"186px"} h={"186px"} />
        <VStack alignItems={"start"}>
          <Text fontWeight={"700"} fontSize={"35px"}>
            حدیثا
          </Text>
          <Text
            color={"#153F45"}
            fontWeight={"100"}
            fontSize={"14px"}
            w={{
              base: "90px",
              md: "100px",
              lg: "200px",
              xl: "300px",
              "2xl": "370px",
            }}
          >
            هوش مصنوعی تحلیل‌گر احادیث با بهره‌گیری از پردازش زبان طبیعی و
            یادگیری ماشین، به شناسایی، دسته‌بندی، و تفسیر دقیق متون حدیثی
            می‌پردازد.
          </Text>
        </VStack>
        <HStack gap={"40px"}>
          {menuList?.map((item) => (
            <Text>{item?.title}</Text>
          ))}
        </HStack>
        <HStack gap={"40px"}>
          <Image src="/eitalogo.png" w={"28px"} h={"28px"} />
          <Image src="/telegramlogo.png" w={"28px"} h={"28px"} />
          <Image src="/threadlogo.png" w={"28px"} h={"28px"} />
        </HStack>
      </HStack>
      <HStack
        alignItems={"center"}
        h={"118px"}
        gap={0}
        w={"100%"}
        justifyContent={"space-between"}
        borderTop={"1px"}
        borderColor={"#319CAA"}
      >
        <Container
          as={HStack}
          maxW="container.xl"
          justifyContent={"space-between"}
          alignItems={"center"}
        >
          <Text
            color={"#153F45"}
            fontWeight={"300"}
            fontSize={"13px"}
            w={"100%"}
            textAlign={"center"}
          >
            © تمام حقوق اين وب‌سايت نیز برای مؤسسه هوش مصنوعی و تمدن اسلامی
            (همتا) است.
          </Text>
        </Container>
      </HStack>
    </Box>
  );
};

export default Header;
