import { Box, Button, ButtonGroup, Container, HStack, IconButton, Image, Input, InputGroup, InputLeftElement, Stack, Text, VStack } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { IoRadioOutline, IoPower, IoEarth, IoCameraOutline, IoPricetagOutline, IoAlbumsOutline, IoDocumentTextOutline, IoAnalytics, IoAlertCircleOutline, IoAddCircleOutline, IoArchiveOutline, IoPricetagsOutline, IoDocumentAttachOutline } from "react-icons/io5";
import { IoIosArrowDown, IoMdPricetags } from "react-icons/io";
import SubLayout from './sub-layout';
import Eng from '../../../public/eng.png'
import { useHistory, useLocation } from 'react-router-dom';
import { BooleanParam, useQueryParams, withDefault } from 'use-query-params';
import { FaFilter } from "react-icons/fa";
import { AiOutlineBank, AiOutlineTag } from "react-icons/ai";
import { FaCommentSms } from "react-icons/fa6";

const menuList = [

  { title: 'فیلم آنلاین', icon: <IoCameraOutline />, link: 'cameras', status: true },
  { title: 'فیلم های آرشیو شده', icon: <IoAlbumsOutline />, link: 'archive', status: true },
  { title: 'فریم های آرشیو شده', status: false, icon: <IoArchiveOutline />, },
  { title: 'فیلم های برچسب خورده (جنسیت + حجاب) _ فریم های برچسب خورده هویت', icon: <IoPricetagOutline />, link: 'tagged', status: true },
  { title: `فریم های برچسب خورده `, link: 'all', status: true, icon: <IoPricetagsOutline /> },
  { title: 'فریم های برچسب خورده صحت سنجی شده با BTS', status: true, icon: <AiOutlineTag />, link: 'bts' },
  { title: 'بانک جامعه هدف', link: 'activity', icon: <AiOutlineBank />, status: true },
  { title: 'ارسال پیامک به جامعه هدف', status: true, icon: <FaCommentSms />, link: 'sms' },
  { title: 'تشکیل پرونده قضایی جامعه هدف', status: true, icon: <IoDocumentAttachOutline />, link: 'file' },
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
    menu: withDefault(BooleanParam, true ,true)
  })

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


  return (
    <Stack h={'100vh'} overflowY={'auto'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} backgroundColor={'#f1f5f9'} >
      <Box
        position="fixed"
        right={0}
        top={0}
        bottom={0}
        width={filters?.menu ? '250px' : '50px'}
        backgroundColor="#0F172A"
        alignItems={'center'}
        justifyContent={'center'}
        sx={{ '::-webkit-scrollbar': { display: 'none' }, 'scrollbar-width': 'none', '-ms-overflow-style': 'none' }}
        borderLeft={'1px'}
        overflowY={'scroll'}
        zIndex={99}
      >
        <HStack marginBottom="10" alignItems={'center'} justifyContent={'center'} mt={'20px'}>
          <IconButton icon={<IoRadioOutline />} variant={'ghost'} color={'white'} fontSize={'30px'} />
          {filters?.menu && <Text fontSize="lg" color={'white'}>سامانه نظارت دوربین</Text>}
          {/* <IconButton onClick={e => setFilters({ option: !filters?.option })} icon={<FaFilter />} variant={'ghost'} color={'white'} _hover={{ backgroundColor: 'none' }}></IconButton> */}
        </HStack>
        <VStack alignItems={'center'} justifyContent={'space-between'} h={'92%'} w={'100%'} >
          {/* <InputGroup>
            <Input placeholder="جست و جو..." color={'white'} textColor={'white'} />
            <InputLeftElement pointerEvents='none'>
              <IoSearchOutline />
            </InputLeftElement>
          </InputGroup> */}
          <VStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
            {/* <ButtonGroup size='sm' isAttached variant='outline' w={'100%'} >
            </ButtonGroup> */}
            {
              menuList?.map((item) => (
                <HStack gap={0} justifyContent={'start'} alignItems={'center'} w={'100%'} cursor={'pointer'} as={Link} to={`/${item?.link || ''}?${new URLSearchParams(filters)}`} borderRight={location.pathname != `/${item?.link}` ? 'none' : '4px'} borderColor={'blue.400'}pl={filters?.menu ? '0' : 0} _hover={{ backgroundColor: 'none' }}>
                  <HStack gap={0} alignItems={'center'} w={'100%'} h={'100%'} justifyContent={'center'} as={Button} background={'none'} borderRadius={0} isDisabled={!item?.status} px={0} sx={{
                    '&:hover': {
                      '.hover-icon': { color: 'black' },
                      '.hover-text':{color:'black'}
                    },
                  }}
                    _hover={filters?.menu ? { backgroundColor: 'gray.300' } : { background: 'none' }} pl={filters?.menu ?'10px':'0px'} backgroundColor={location.pathname == `/${item?.link}` ? 'white' : 'none'}>
                    <IconButton icon={item?.icon} variant={'ghost'} color={location.pathname == `/${item?.link}` ? 'black' : 'white'} fontSize={'14px'} justifyContent={'center'} _hover={!filters?.menu && { backgroundColor: 'white', color: 'black' }} className="hover-icon" />
                    <Text display={filters?.menu ? 'block' : 'none'} color={location.pathname == `/${item?.link}` ? 'black' : 'white'} overflowWrap={'break-word'} w={'100%'} textAlign={'start'} fontSize={'12px'} whiteSpace={'normal'} className='hover-text'>{item?.title}</Text>
                  </HStack>
                  {
                    item?.hasArrow && <IconButton icon={<IoIosArrowDown />} variant={'ghost'} color={'white'} _hover={{ backgroundColor: 'none' }} />
                  }
                </HStack>
              ))
            }
          </VStack>
          <HStack w={'100%'} justifyContent={'center'} borderTop={'1px'} paddingTop={'10px'} borderColor={'black'} onClick={logoutHandle} cursor={'pointer'}>
            {filters?.menu && <Text color={'red'}>خروج از حساب </Text>}
            <IconButton icon={<IoPower />} color={'red'} minH={'40px'} fontSize={'20px'} borderRightRadius={0} borderColor={'gray'} w={'10%'} onClick={logoutHandle} variant={'ghost'} _hover={{background:'none'}}/>
            {/* <Text color={'white'}>انگلیسی</Text>
            <Image src='../../../public/eng.png' cursor={'pointer'} /> */}
            {/* <Image src='../../../public/iri.png' cursor={'pointer'} /> */}
            {/* <Text color={'white'}>فارسی</Text> */}
          </HStack>
          {/* Add more items as needed */}
        </VStack>
      </Box >
      {children}
      {/* <Outlet /> */}
    </Stack>
  )
}

export default MainLayout
