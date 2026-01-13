import {
  Box,
  Button,
  Container,
  HStack,
  IconButton,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Stack,
  Text,
  Tooltip,
  VStack,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  IoRadioOutline,
  IoPower,
  IoEarth,
  IoCameraOutline,
  IoPricetagOutline,
  IoAlbumsOutline,
  IoDocumentTextOutline,
  IoAnalytics,
  IoAlertCircleOutline,
  IoAddCircleOutline,
  IoArchiveOutline,
  IoPricetagsOutline,
  IoDocumentAttachOutline,
  IoPlayForward,
  IoCamera,
  IoPerson,
  IoSettings,
  IoCheckmarkDone,
} from "react-icons/io5";
import { BooleanParam, withDefault, useQueryParams } from "use-query-params";
import { AiOutlineBank, AiOutlineMessage, AiOutlineTag } from "react-icons/ai";
import { FaCommentSms } from "react-icons/fa6";
import { LuLayoutDashboard, LuSendToBack } from "react-icons/lu";
import { BiMovie } from "react-icons/bi";
import { MdLiveTv } from "react-icons/md";
import {
  RiArchiveStackLine,
  RiCameraAiLine,
  RiCameraLensAiLine,
  RiClapperboardAiLine,
  RiLiveLine,
  RiMovie2AiLine,
  RiUserSettingsLine,
} from "react-icons/ri";
import { CiWifiOff } from "react-icons/ci";
import { BsArchive } from "react-icons/bs";
import { FiUserCheck } from "react-icons/fi";
import {
  TbMessage2Cog,
  TbMessage2Share,
  TbMessage2Up,
  TbReportAnalytics,
} from "react-icons/tb";

const menuList = [
  {
    title: "داشبورد",
    icon: <LuLayoutDashboard />,
    link: "dashboard",
    status: true,
  },
  {
    title: "فیلم آنلاین",
    icon: <RiLiveLine />,
    link: "cameras",
    status: true,
  },
  {
    title: "فیلم آنلاین برچسب خورده",
    icon: <RiMovie2AiLine />,
    link: "stream",
    status: true,
  },
  {
    title: "فیلم آفلاین و تصویر",
    icon: <CiWifiOff />,
    link: "archive",
    status: true,
  },
  {
    title: "فیلم آفلاین برچسب خورده",
    icon: <RiClapperboardAiLine />,
    link: "tagged",
    status: true,
  },
  {
    title: `تصویر برچسب خورده `,
    link: "all",
    status: true,
    icon: <RiCameraAiLine />,
  },
  {
    title: `فیلم آرشیو شده `,
    link: "archive-movie",
    status: true,
    icon: <BsArchive />,
  },
  {
    title: "فریم های آرشیو شده",
    status: true,
    icon: <RiArchiveStackLine />,
    link: "archive_frame",
  },
  {
    title: `کنترل انسانی فریم های برچسب خورده اولیه`,
    link: "frame_control",
    status: true,
    icon: <FiUserCheck />,
  },
  {
    title: `کنترل انسانی فریم های برچسب خورده نهایی`,
    link: "final_frame_control",
    status: true,
    icon: <IoCheckmarkDone />,
  },
  {
    title: `فریم های برچسب خورده ارسال شده`,
    link: "list_sent_sms_messages",
    status: true,
    icon: <TbMessage2Up />,
  },
  {
    title: "فریم های برچسب خورده صحت سنجی شده با BTS",
    status: true,
    icon: <RiCameraLensAiLine />,
    link: "bts",
  },
  {
    title: "بانک جامعه هدف",
    link: "activity",
    icon: <AiOutlineBank />,
    status: true,
  },
  {
    title: "ارسال پیامک به جامعه هدف",
    status: true,
    icon: <TbMessage2Share />,
    link: "sms",
  },
  {
    title: "تشکیل پرونده قضایی جامعه هدف",
    status: true,
    icon: <IoDocumentAttachOutline />,
    link: "file",
  },
  {
    title: "گزارشات دوربین",
    icon: <TbReportAnalytics />,
    status: true,
    link: "report_camera",
  },
  {
    title: "نمایش حجم تردد بین مناطق شهری",
    icon: <IoEarth />,
    status: true,
    link: "routing-od",
  },
  {
    title: "توزیع کشوری_استانی",
    icon: <LuSendToBack />,
    status: true,
    link: "country-identity",
  },
  {
    title: "توزیع استانی_شهرستانی",
    icon: <IoEarth />,
    status: true,
    link: "city-identity",
  },
  {
    title: "اضافه کردن دوربین",
    icon: <IoCamera />,
    status: true,
    link: "addstream",
  },
  {
    title: "اضافه کردن هویت",
    icon: <IoPerson />,
    status: true,
    link: "identity",
  },
  {
    title: "مدیریت کاربران",
    icon: <RiUserSettingsLine />,
    status: true,
    link: "settings",
  },
  {
    title: "گزارشات پیامکی",
    icon: <AiOutlineMessage />,
    status: true,
    link: "sms_table",
  },
  // { title: "تنظیمات", icon: <IoSettings />, status: true, link: "generals" },
  {
    title: "تنظیمات",
    icon: <IoSettings />,
    status: true,
    link: "generals_sms",
  },
];

const MainLayout = ({ children }) => {
  const sidebarRef = React.useRef(null);
  const itemRefs = React.useRef({});

  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1),
    setting: withDefault(BooleanParam, 0),
    menu: withDefault(BooleanParam, true),
  });

  const [winWidth, setWinWidth] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Track window width safely
  useEffect(() => {
    setWinWidth(window.innerWidth);
  }, []);

  // Redirect if no token
  useEffect(() => {
    if (!localStorage.getItem("tokencameratracker")) {
      navigate("/login");
    }
  }, [navigate]);

  // Auto close menu on small screens for /stream
  useEffect(() => {
    if (location.pathname === "/stream" && window.innerWidth < 1400) {
      setFilters({ menu: false });
    }
  }, []);

  const logoutHandle = () => {
    localStorage.removeItem("tokencameratracker");
    navigate("/login");
  };

  const isActive = (link) => {
    if (location.pathname === `/${link}`) return true;
    if (location.pathname === "/" && link === "cameras") return true;
    return false;
  };

  useEffect(() => {
    const activeItem = itemRefs.current[location.pathname.replace("/", "")];

    if (activeItem && sidebarRef.current) {
      activeItem.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [location.pathname]);

  const menuOpen = filters?.menu && winWidth > 900;

  return (
    <Stack
      h="100vh"
      overflowY="auto"
      bg="#f1f5f9"
      sx={{ "::-webkit-scrollbar": { display: "none" } }}
    >
      {/* Sidebar */}
      <Box
        ref={sidebarRef}
        position="fixed"
        right={0}
        top={0}
        bottom={0}
        width={menuOpen ? "250px" : "50px"}
        bg="#232b3ff2"
        overflowY="scroll"
        zIndex={99}
        h="100vh"
        sx={{ "::-webkit-scrollbar": { display: "none" } }}
      >
        {/* Header */}
        <VStack justify="center" mt="20px" mb="20px">
          <IconButton
            icon={<IoRadioOutline color="white" />}
            variant="ghost"
            fontSize="35px"
            onClick={() => setFilters({ menu: !filters?.menu })}
            _hover={{ bg: "none" }}
          />
          {menuOpen && (
            <Text fontSize="lg" fontWeight={"extrabold"} color="white">
              سامانه نظارت دوربین
            </Text>
          )}
        </VStack>

        {/* Menu List */}
        <VStack h="92%" justify="space-between" w="100%">
          <VStack w="100%" align="start" gap={0}>
            {menuList.map((item) => (
              <Tooltip key={item.link} label={!menuOpen && item.title}>
                <HStack
                  ref={(el) => (itemRefs.current[item.link] = el)}
                  w="100%"
                  as={Link}
                  to={`/${item.link}?${new URLSearchParams(filters)}`}
                  borderRight={isActive(item.link) ? "4px" : "none"}
                  borderBottom={"1px"}
                  borderColor="blue.400"
                  borderBottomColor={"#80808038"}
                  h={"45px"}
                >
                  <HStack
                    as={Button}
                    w="100%"
                    h={"45px"}
                    borderRadius="0"
                    bg={isActive(item.link) ? "white" : "none"}
                    px={0}
                    isDisabled={!item.status}
                    justify="center"
                    _hover={menuOpen ? { bg: "gray.300" } : { bg: "none" }}
                    pl={menuOpen ? "10px" : "0"}
                  >
                    <IconButton
                      icon={item.icon}
                      variant="ghost"
                      fontSize="22px"
                      color={isActive(item.link) ? "black" : "white"}
                      _hover={!menuOpen && { bg: "white", color: "black" }}
                    />
                    {menuOpen && (
                      <Text
                        color={isActive(item.link) ? "black" : "white"}
                        fontSize="11px"
                        textAlign="start"
                        w="100%"
                        whiteSpace={"normal"}
                      >
                        {item.title}
                      </Text>
                    )}
                  </HStack>
                </HStack>
              </Tooltip>
            ))}
          </VStack>

          {/* Logout */}
          <HStack
            w="100%"
            justify="center"
            pt="10px"
            cursor="pointer"
            onClick={logoutHandle}
          >
            {menuOpen && <Text color="red">خروج از حساب </Text>}
            <IconButton
              icon={<IoPower />}
              color="red"
              fontSize="20px"
              variant="ghost"
              _hover={{ bg: "none" }}
            />
          </HStack>
        </VStack>
      </Box>

      {children}
    </Stack>
  );
};

export default MainLayout;
