import {
  HStack, IconButton, SimpleGrid, Text, VStack, Button,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  Box,
  RadioGroup,
  Radio,
  FormControl,
  FormLabel, Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
  Input,
} from '@chakra-ui/react'
import React from 'react'
import { IoIosArrowBack } from 'react-icons/io'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination'
import SubLayout from '../../components/ui/sub-layout'
import MainLayout from '../../components/ui/main-layout'
import { IoSettingsOutline } from "react-icons/io5";
import { BooleanParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'

const cams = [
  'cam-khz-1',
  'cam-khz-2',
  'cam-khz-3',
  'cam-khz-4',
  'cam-mz-bridge',
  'cam-mz-bs',
  // 'cam-khz-4'
]

const Info = () => {

  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1)
  })
  const { data: dataEntezami, isLoading, error } = useSWR(`/v1/camera_manager/online_police_camera_id`, { refreshInterval: 5000 })


  const handlePageChange = (pageNumber) => {
    // setCurrentPage(pageNumber);
    // setFilters({ page: pageNumber })
    // You can also fetch data from backend based on the selected page number
  };
  return (
    <MainLayout>
      <HStack>
        {/* <SubLayout /> */}

        <VStack marginRight={'250px'} transition={'.5s'} paddingY={'30px'} px={'20px'} overflowY={'scroll'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} h={'100vh'} gap={'20px'}>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'white'} w={'100%'} textAlign={'start'} fontSize={'22px'}>ارسال پیامک به جامعه هدف</Text>

          </HStack>
          <VStack h={'100%'} w={'100%'}  border={'1px'} borderColor={'white'} backgroundColor="#404099" p={'10px'} alignItems={'start'}>
           <HStack>
            <Text color={'white'}>جست و جو:</Text>
           <Input m={'20px'} w={'200px'}  textColor={'white'}/>
           </HStack>
            <TableContainer  w={'100%'}>
              <Table variant='simple'>
                <Thead>
                  <Tr>
                    <Th textColor={'white'}>ردیف</Th>
                    <Th textColor={'white'}>نام</Th>
                    <Th textColor={'white'}>نام خانوادگی</Th>
                    <Th textColor={'white'}>کدملی</Th>
                    <Th textColor={'white'}>شماره تلفن</Th>
                    <Th textColor={'white'}>متن پیامک</Th>
                    <Th textColor={'white'}>وضعیت ارسال</Th>
                    <Th textColor={'white'}>نام</Th>
                    <Th textColor={'white'}>نام</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  <Tr>
                    <Td textColor={'white'}>inches</Td>
                    <Td textColor={'white'}>millimetres (mm)</Td>
                    <Td textColor={'white'}>millimetres (mm)</Td>
                    <Td textColor={'white'}>millimetres (mm)</Td>
                    <Td textColor={'white'}>millimetres (mm)</Td>
                    <Td textColor={'white'}>millimetres (mm)</Td>
                    <Td textColor={'white'}>millimetres (mm)</Td>
                    <Td textColor={'white'}>millimetres (mm)</Td>
                    <Td textColor={'white'}>millimetres (mm)</Td>
                  </Tr>
                </Tbody>
              </Table>
            </TableContainer>
          </VStack>
        </VStack>
      </HStack>


    </MainLayout>

  )
}

export default Info
