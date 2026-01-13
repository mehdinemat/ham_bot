import {
  Box,
  Flex,
  Text,
  Button,
  HStack,
  IconButton,
  Menu,
  MenuList,
  MenuDivider,
  MenuItem,
  MenuButton,
  Image,
} from "@chakra-ui/react";
import { CiSearch } from "react-icons/ci";
import { IoBookOutline } from "react-icons/io5";
import { MdVoiceChat } from "react-icons/md";
import { GoHome } from "react-icons/go";
import { IoBookmarksOutline } from "react-icons/io5";
import { AiOutlineMenu } from "react-icons/ai";
import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AppContext } from "./Layout";

const menuList = [
  {
    title: "صفحه اصلی",
    icon: "/home-22.png",
    active_icon: "/home-2.png",
    link: "/",
  },
  // { title: 'جستجو', icon: './home_2.png', link: '/search' },
  {
    title: "چت بات",
    icon: "/message.png",
    active_icon: "/message_active.png",
    link: "/chatbot",
  },
  {
    title: "کتابخانه",
    icon: "/book.png",
    active_icon: "/book_active.png",
    link: "/library",
  },
];
const menuList2 = [
  {
    title: "ورود به سایت",
    icon: "/message.png",
    active_icon: "/message_active.png",
    link: "/login",
  },
];

// const menuList2 = [
//   { title: "", icon: "/search_normal.png", link: "/search" },
//   { title: "", icon: "/save.png", link: "/bookmarks" },
//   { title: "", icon: "/logout.png", link: "/login" },
//   { title: "", icon: "/menu.png", link: "/menu" },
// ];

const Header = () => {
  const { step, setStep, isExpanded, setIsExpanded } = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const handleLinkClick = (link) => {
    setStep("home");
    setIsExpanded(false);
    navigate(link);
  };

  function matchesPath(path, link) {
    const input = "/library";
    const regex = new RegExp(`^${link}(\/[^\/]+)?$`);
    return regex.test(path);
  }

  return (
    <Box
      position="fixed"
      top="23px"
      left="50%"
      transform="translateX(-50%)"
      w={{
        base: "650px",
        md: "950px",
        lg: "900px",
        xl: "950px",
        "2xl": "1150px",
      }}
      h="76px"
      zIndex="sticky"
      /* 🔥 Glass background */
      bg="#243D8466"
      backdropFilter="blur(20px)"
      WebkitBackdropFilter="blur(20px)"
      /* 🔥 Blur shadow stack */
      boxShadow="
    0px 7px 14px rgba(63, 68, 75, 0.15),
    0px 26px 26px rgba(63, 68, 75, 0.13),
    0px 59px 35px rgba(63, 68, 75, 0.08),
    0px 104px 42px rgba(63, 68, 75, 0.03),
    0px 163px 45px rgba(63, 68, 75, 0)
  "
      px="50px"
      py={2}
      borderRadius="35px"
      /* optional polish */
      border="1px solid rgba(255, 255, 255, 0.12)"
    >
      <Flex justify="space-between" align="center" height="100%">
        <Flex
          as={HStack}
          justifyContent={"space-between"}
          gap={4}
          w={"100%"}
          height="100%"
        >
          <HStack gap={"20px"}>
            <Image
              src="/header_logo.png"
              height={"53px"}
              w={"171px"}
              onClick={(e) => handleLinkClick("/")}
              cursor={"pointer"}
            />
            {menuList?.map((item) => (
              <Button
                variant={"ghost"}
                borderRadius={"12px"}
                height={"48px"}
                color={"white"}
                onClick={(e) => handleLinkClick(item?.link)}
                fontWeight={"400"}
                _hover={{ bgColor: "#93BFCC33" }}
              >
                {item?.title}
              </Button>
            ))}
          </HStack>
          <HStack gap={"20px"}>
            <Button
              bg="linear-gradient(339.96deg, #4050FF -27.39%, #263099 108.61%)"
              color="white"
              _hover={{
                bg: "linear-gradient(339.96deg, #4050FF -27.39%, #263099 108.61%)",
              }}
              borderRadius={"20px"}
              onClick={(e) => handleLinkClick(item?.link)}
              fontWeight={"400"}
              height={"48px"}
            >
              رایگان شروع کن
            </Button>
            {menuList2?.map((item) => (
              <Button
                bgColor={"#93BFCC33"}
                borderRadius={"20px"}
                height={"48px"}
                color={"white"}
                onClick={(e) => handleLinkClick(item?.link)}
                fontWeight={"400"}
                // _hover={{ bgColor: "#93BFCC33" }}
              >
                {item?.title}
              </Button>
            ))}
          </HStack>
        </Flex>
        {/* <HStack>
          <Menu>
            <IconButton as={MenuButton} icon={<AiOutlineMenu />} variant={'ghost'} />

            <MenuList>
              <MenuItem onClick={() => alert("Profile clicked")}>Profile</MenuItem>
              <MenuItem>Settings</MenuItem>
              <MenuItem>Billing</MenuItem>
              <MenuDivider />
              <MenuItem color="red.500">Log out</MenuItem>
            </MenuList>
          </Menu>
          <IconButton icon={<IoBookmarksOutline />} variant={'ghost'} />
        </HStack> */}
      </Flex>
    </Box>
  );
};

export default Header;
