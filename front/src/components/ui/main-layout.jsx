import {
  Box, Button, Container, HStack, IconButton, Image, Input,
  InputGroup, InputLeftElement, Stack, Text, Tooltip, VStack
} from '@chakra-ui/react';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  IoRadioOutline, IoPower, IoEarth, IoCameraOutline, IoPricetagOutline,
  IoAlbumsOutline, IoDocumentTextOutline, IoAnalytics, IoAlertCircleOutline,
  IoAddCircleOutline, IoArchiveOutline, IoPricetagsOutline,
  IoDocumentAttachOutline, IoPlayForward, IoCamera, IoPerson, IoSettings
} from "react-icons/io5";
import { IoIosArrowDown } from "react-icons/io";
import { BooleanParam, withDefault, useQueryParams } from "use-query-params";
import { AiOutlineBank, AiOutlineMessage, AiOutlineTag } from "react-icons/ai";
import { FaCommentSms } from "react-icons/fa6";
import { LuLayoutDashboard } from "react-icons/lu";

const menuList = [
  { title: 'داشبورد', icon: <LuLayoutDashboard />, link: 'dashboard', status: true },
  { title: 'فیلم آنلاین', icon: <IoCameraOutline />, link: 'cameras', status: true },
  { title: 'فیلم آنلاین برچسب خورده', icon: <IoPlayForward />, link: 'stream', status: true },
  { title: 'فیلم آفلاین و تصویر', icon: <IoAlbumsOutline />, link: 'archive', status: true },
  { title: 'فیلم آفلاین برچسب خورده', icon: <IoPricetagOutline />, link: 'tagged', status: true },
  { title: `تصویر برچسب خورده `, link: 'all', status: true, icon: <IoPricetagsOutline /> },
  { title: `فیلم آرشیو شده `, link: 'archive-movie', status: true, icon: <IoPricetagsOutline /> },
  { title: 'فریم های آرشیو شده', status: true, icon: <IoArchiveOutline />, link: 'archive_frame' },
  { title: `کنترل انسانی فریم های برچسب خورده`, link: 'frame_control', status: true, icon: <IoPricetagsOutline /> },
  { title: 'گزارشات دوربین', icon: <IoEarth />, status: true, link: 'report_camera' },
  { title: 'فریم های برچسب خورده صحت سنجی شده با BTS', status: true, icon: <AiOutlineTag />, link: 'bts' },
  { title: 'بانک جامعه هدف', link: 'activity', icon: <AiOutlineBank />, status: true },
  { title: 'ارسال پیامک به جامعه هدف', status: true, icon: <FaCommentSms />, link: 'sms' },
  { title: 'تشکیل پرونده قضایی جامعه هدف', status: true, icon: <IoDocumentAttachOutline />, link: 'file' },
  { title: 'نمایش حجم تردد بین مناطق شهری', icon: <IoEarth />, status: true, link: 'routing-od' },
  { title: 'توزیع کشوری_استانی', icon: <IoEarth />, status: true, link: 'country-identity' },
  { title: 'توزیع استانی_شهرستانی', icon: <IoEarth />, status: true, link: 'city-identity' },
  { title: 'اضافه کردن دوربین', icon: <IoCamera />, status: true, link: 'addstream' },
  { title: 'اضافه کردن هویت', icon: <IoPerson />, status: true, link: 'identity' },
  { title: 'مدیریت کاربران', icon: <IoPerson />, status: true, link: 'settings' },
  { title: 'گزارشات پیامکی', icon: <AiOutlineMessage />, status: true, link: 'sms_table' },
  { title: 'تنظیمات', icon: <IoSettings />, status: true, link: 'generals' },
  { title: 'تنظیمات ارسال پیامک', icon: <IoSettings />, status: true, link: 'generals_sms' },
];

const MainLayout = ({ children }) => {

  const sidebarRef = React.useRef(null);
  const itemRefs = React.useRef({});

  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1),
    setting: withDefault(BooleanParam, 0),
    menu: withDefault(BooleanParam, true)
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
        block: "center"
      });
    }
  }, [location.pathname]);

  const menuOpen = filters?.menu && winWidth > 900;

  return (
    <Stack h="100vh" overflowY="auto" bg="#f1f5f9" sx={{ '::-webkit-scrollbar': { display: 'none' } }}>
      {/* Sidebar */}
      <Box
        ref={sidebarRef}

        position="fixed"
        right={0}
        top={0}
        bottom={0}
        width={menuOpen ? "250px" : "50px"}
        bg="#0F172A"
        overflowY="scroll"
        zIndex={99}
        h="100vh"
        sx={{ '::-webkit-scrollbar': { display: 'none' } }}
      >
        {/* Header */}
        <HStack justify="center" mt="20px" mb="20px">
          <IconButton
            icon={<IoRadioOutline color="white" />}
            variant="ghost"
            fontSize="20px"
            onClick={() => setFilters({ menu: !filters?.menu })}
            _hover={{ bg: "none" }}
          />
          {menuOpen && <Text fontSize="lg" color="white">سامانه نظارت دوربین</Text>}
        </HStack>

        {/* Menu List */}
        <VStack h="92%" justify="space-between" w="100%">
          <VStack w="100%" align="start">
            {menuList.map((item) => (
              <Tooltip key={item.link} label={!menuOpen && item.title}>
                <HStack
                  ref={(el) => (itemRefs.current[item.link] = el)}

                  w="100%"
                  as={Link}
                  to={`/${item.link}?${new URLSearchParams(filters)}`}
                  borderRight={isActive(item.link) ? "4px" : "none"}
                  borderColor="blue.400"
                >
                  <HStack
                    as={Button}
                    w="100%"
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
                      fontSize="14px"
                      color={isActive(item.link) ? "black" : "white"}
                      _hover={!menuOpen && { bg: "white", color: "black" }}
                    />
                    {menuOpen && (
                      <Text
                        color={isActive(item.link) ? "black" : "white"}
                        fontSize="12px"
                        textAlign="start"
                        w="80%"
                        whiteSpace={'normal'}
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
            borderTop="1px"
            borderColor="black"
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
