import { Box, Button, ButtonGroup, Container, HStack, IconButton, Image, Input, InputGroup, InputLeftElement, Stack, Text, Tooltip, VStack } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { IoRadioOutline, IoPower, IoEarth, IoCameraOutline, IoPricetagOutline, IoAlbumsOutline, IoDocumentTextOutline, IoAnalytics, IoAlertCircleOutline, IoAddCircleOutline, IoArchiveOutline, IoPricetagsOutline, IoDocumentAttachOutline, IoPlayForward, IoCamera, IoPerson, IoMenu, IoSettings } from "react-icons/io5";
import { IoIosArrowDown, IoIosArrowForward, IoMdPricetags } from "react-icons/io";
import SubLayout from './sub-layout';
import Eng from '../../../public/eng.png'
import { useLocation } from 'react-router-dom';
import { BooleanParam, useQueryParams, withDefault } from 'use-query-params';
import { FaFilter } from "react-icons/fa";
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
  // { title: 'آمار و ارقام', icon: <IoAnalytics />, link: 'statistics', status: true },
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
  { title: 'نقشه دوربین ها', icon: <IoEarth />, status: false },
  { title: 'فعالیت ها و مستندات', icon: <IoDocumentTextOutline />, status: false },
  { title: 'نمودار ها', icon: <IoAnalytics />, status: false },
  { title: 'قوانین حجاب', icon: <IoAlertCircleOutline />, status: false },
  { title: 'افزودن کاربر جدید', icon: <IoAddCircleOutline />, status: false }
]

const MainLayout = ({ children }) => {
  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1),
    setting: withDefault(BooleanParam, 0),
    menu: withDefault(BooleanParam, true, true)
  })
  const [isAdmin, setIsAdmin] = useState('')

  const location = useLocation()
  const navigate = useNavigate()

  const logoutHandle = e => {
    localStorage.removeItem('tokencameratracker')
    navigate('/login')
  }

  useEffect(() => {
    const token = localStorage.getItem('tokencameratracker')
    if (!token) {
      navigate('/login')
    }
  }, [navigate])

  useEffect(() => {
    setIsAdmin(localStorage.getItem('account_role'))
  }, [])

  useEffect(() => {

    if (location.pathname == `/stream` && window.innerWidth < 1400) {
      setFilters({ menu: false })
    }
  }, [])

  const safeParse = (input) => {
    try {
      return JSON.parse(input || '[]'); // Default to an empty array
    } catch (error) {
      return [];
    }
  };



  return (
    <Stack h={'100vh'} overflowY={'auto'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} backgroundColor={'#f1f5f9'} >
      <Box
        position="fixed"
        right={0}
        top={0}
        bottom={0}
        width={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'}
        backgroundColor="#0F172A"
        alignItems={'center'}
        justifyContent={'center'}
        sx={{ '::-webkit-scrollbar': { display: 'none' }, 'scrollbar-width': 'none', '-ms-overflow-style': 'none' }}
        borderLeft={'1px'}
        overflowY={'scroll'}
        zIndex={99}
        height={'100vh'}
      >
        <HStack marginBottom="20px" alignItems={'center'} justifyContent={'center'} mt={'20px'}>
          {
            filters?.menu ? <IconButton _hover={{ bgColor: 'none' }} icon={<IoRadioOutline color='white' />} fontSize={'20px'} variant={'ghost'} onClick={e => setFilters({ menu: !filters?.menu })} /> : <IconButton _hover={{ bgColor: 'none' }} variant={'ghost'} icon={<IoRadioOutline color='white' />} onClick={e => setFilters({ menu: !filters?.menu })} fontSize={'20px'} />
          }
          {/* <IconButton icon={<IoRadioOutline />} variant={'ghost'} color={'white'} fontSize={'30px'} /> */}
          {(filters?.menu && window.innerWidth > 900) && <Text fontSize="lg" color={'white'}>سامانه نظارت دوربین</Text>}
        </HStack>
        <VStack alignItems={'center'} justifyContent={'space-between'} h={'92%'} w={'100%'} >

          <VStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
            {
              menuList?.map((item) => (
                <Tooltip label={!filters?.menu && item?.title}>
                  <HStack
                    // cursor={(safeParse(isAdmin)?.includes(item?.link) || item?.link == '/' || item?.link == 'dashboard') ? 'pointer' : 'not-allowed'}
                    // pointerEvents={(safeParse(isAdmin)?.includes(item?.link) || item?.link == '/' || item?.link == 'dashboard') ? 'auto' : 'none'}
                    // opacity={(safeParse(isAdmin)?.includes(item?.link) || item?.link == '/' || item?.link == 'dashboard') ? 1 : 0.4}
                    gap={0} justifyContent={'start'} alignItems={'center'} w={'100%'} as={Link} to={`/${item?.link || ''}?${new URLSearchParams(filters)}`} borderRight={location.pathname != `/${item?.link}` ? location.pathname == '/' && item?.link == 'cameras' ? '4px' : 'none' : '4px'} borderColor={'blue.400'} pl={filters?.menu ? '0' : 0} _hover={{ backgroundColor: 'none' }}>
                    <HStack gap={0} alignItems={'center'} w={'100%'} h={'100%'} justifyContent={'center'} as={Button} background={'none'} borderRadius={0} isDisabled={!item?.status} px={0} sx={{
                      '&:hover': {
                        '.hover-icon': { color: 'black' },
                        '.hover-text': { color: 'black' }
                      },
                    }}
                      _hover={(filters?.menu && window.innerWidth > 900) ? { backgroundColor: 'gray.300' } : { background: 'none' }} pl={(filters?.menu && window.innerWidth > 900) ? '10px' : '0px'} backgroundColor={location.pathname == `/${item?.link}` ? 'white' : (location?.pathname == '/' && item?.link == 'cameras') ? 'white' : 'none'}>
                      <IconButton icon={item?.icon} variant={'ghost'} color={location.pathname == `/${item?.link}` ? 'black' : (location?.pathname == '/' && item?.link == 'cameras') ? 'black' : 'white'} fontSize={'14px'} justifyContent={'center'} _hover={!(filters?.menu && window.innerWidth > 900) && { backgroundColor: 'white', color: 'black' }} className="hover-icon" />
                      <Text display={(filters?.menu && window.innerWidth > 900) ? 'block' : 'none'} color={location.pathname == `/${item?.link}` ? 'black' : (location?.pathname == '/' && item?.link == 'cameras') ? 'black' : 'white'} overflowWrap={'break-word'} w={'100%'} textAlign={'start'} fontSize={'12px'} whiteSpace={'normal'} className='hover-text'>{item?.title}</Text>
                    </HStack>
                    {
                      item?.hasArrow && <IconButton icon={<IoIosArrowDown />} variant={'ghost'} color={'white'} _hover={{ backgroundColor: 'none' }} />
                    }
                  </HStack>
                </Tooltip>
              ))
            }
          </VStack>
          <HStack w={'100%'} justifyContent={'center'} borderTop={'1px'} paddingTop={'10px'} borderColor={'black'} onClick={logoutHandle} cursor={'pointer'}>
            {(filters?.menu && window.innerWidth > 900) && <Text color={'red'}>خروج از حساب </Text>}
            <IconButton icon={<IoPower />} color={'red'} minH={'40px'} fontSize={'20px'} borderRightRadius={0} borderColor={'gray'} w={'10%'} onClick={logoutHandle} variant={'ghost'} _hover={{ background: 'none' }} />
          </HStack>
        </VStack>
      </Box >
      {children}
    </Stack>
  )
}

export default MainLayout
