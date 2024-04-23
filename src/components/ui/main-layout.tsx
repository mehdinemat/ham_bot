import { Box, Button, ButtonGroup, Container, HStack, IconButton, Image, Input, InputGroup, InputLeftElement, Stack, Text, VStack } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { IoRadioOutline, IoPower, IoEarth, IoCameraOutline, IoPricetagOutline, IoAlbumsOutline, IoDocumentTextOutline, IoAnalytics, IoAlertCircleOutline, IoAddCircleOutline } from "react-icons/io5";
import { IoIosArrowDown } from "react-icons/io";
import SubLayout from './sub-layout';
import Eng from '../../../public/eng.png'
import { useHistory, useLocation } from 'react-router-dom';

const menuList = [

  { title: 'نقشه دوربین ها', icon: <IoEarth />, hasArrow: true },
  { title: 'مشاهده آنلاین', icon: <IoCameraOutline />, link: 'cameras' },
  { title: 'آرشیو شده ها', icon: <IoAlbumsOutline />, link: 'archive' },
  { title: 'برچسب خورده ها', icon: <IoPricetagOutline />, link: 'tagged' },
  { title: 'فعالیت ها و مستندات', icon: <IoDocumentTextOutline />, hasArrow: true },
  { title: 'نمودار ها', icon: <IoAnalytics /> },
  { title: 'قوانین حجاب', icon: <IoAlertCircleOutline />, hasArrow: true },
  { title: 'افزودن کاربر جدید', icon: <IoAddCircleOutline /> }
]

const MainLayout = ({children}) => {

  const location = useLocation()
  const navigate = useNavigate()

  const logoutHandle = e=>{
    localStorage.removeItem('tokencameratracker')
    navigate('/login')
  }

  useEffect(()=>{
   const token = localStorage.getItem('tokencameratracker')

   if(!token){
    navigate('/login')
   }
  },[navigate])


  return (
    <Stack h={'100vh'} w={'100vw'}>
      <Box
        position="fixed"
        right={0}
        top={0}
        bottom={0}
        width="250px"
        backgroundColor="#404099"
        padding="4"
        sx={{ '::-webkit-scrollbar': { display: 'none' }, 'scrollbar-width': 'none', '-ms-overflow-style': 'none' }}
        borderLeft={'1px'}
        overflowY={'scroll'}
      >
        <HStack marginBottom="4" alignItems={'center'} justifyContent={'center'} >
          <IconButton icon={<IoRadioOutline />} variant={'ghost'} color={'white'} fontSize={'30px'} />
          <Text fontSize="xl" color={'white'}>سامانه نظارت دوربین</Text>
        </HStack>
        {console.log(location.pathname)}
        <VStack alignItems={'start'} justifyContent={'space-between'} w={'100%'} h={'90%'} >
          {/* <InputGroup>
            <Input placeholder="جست و جو..." color={'white'} textColor={'white'} />
            <InputLeftElement pointerEvents='none'>
              <IoSearchOutline />
            </InputLeftElement>
          </InputGroup> */}
          <VStack>
            <ButtonGroup size='sm' isAttached variant='outline' w={'100%'} >
              <Button as={VStack} minH={'40px'} borderLeftRadius={0} borderColor={'gray'} w={'90%'} alignItems={'start'} _hover={{ backgroundColor: 'none' }} >
                <Text color={'white'} >ادمین</Text>
                <Text color={'gray.50'} fontSize={'12px'}>56324329dj20</Text>
              </Button>
              <IconButton aria-label='Add to friends' icon={<IoPower />} color={'red'} minH={'40px'} fontSize={'20px'} borderRightRadius={0} borderColor={'gray'} w={'10%'} onClick={logoutHandle} />
            </ButtonGroup>
            {
              menuList?.map((item) => (
                <HStack gap={0} justifyContent={'space-between'} w={'100%'} cursor={'pointer'} as={Link} to={`/${item?.link}`}>
                  <HStack alignItems={'center'} justifyContent={'center'}>
                    <IconButton icon={item?.icon} variant={'ghost'} color={location.pathname == `/${item?.link}` ? '#2B92F0' : 'white'} fontSize={'20px'} />
                    <Text color={location.pathname == `/${item?.link}` ? '#2B92F0' : 'white'}>{item?.title}</Text>
                  </HStack>
                  {
                    item?.hasArrow && <IconButton icon={<IoIosArrowDown />} variant={'ghost'} color={'white'} _hover={{ backgroundColor: 'none' }} />
                  }
                </HStack>
              ))
            }
          </VStack>
          <HStack w={'100%'} justifyContent={'center'} borderTop={'1px'} paddingTop={'10px'} borderColor={'white'}>
            {/* <Text color={'white'}>انگلیسی</Text>
            <Image src='../../../public/eng.png' cursor={'pointer'} /> */}
            <Image src='../../../public/iri.png' cursor={'pointer'} />
            <Text color={'white'}>فارسی</Text>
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
