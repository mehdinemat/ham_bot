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
import { BooleanParam, NumberParam, useQueryParams, withDefault } from 'use-query-params'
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
    option: withDefault(BooleanParam, 1),
    page: withDefault(NumberParam, 1)
  })
  const { data: dataSms, isLoading, error } = useSWR(`/v1/identity/identity?page=${filters?.page}`)


  const handlePageChange = (pageNumber) => {
    // setCurrentPage(pageNumber);
    setFilters({ page: pageNumber })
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
          <VStack h={'100%'} w={'100%'} border={'1px'} borderColor={'white'} backgroundColor="#404099" p={'10px'} alignItems={'start'}>
            <HStack>
              <Text color={'white'}>جست و جو:</Text>
              <Input m={'20px'} w={'200px'} textColor={'white'} />
            </HStack>
            <TableContainer w={'100%'}>
              <Table variant='simple'>
                <Thead>
                  <Tr>
                    <Th textColor={'white'}>ردیف</Th>
                    <Th textColor={'white'}>نام</Th>
                    <Th textColor={'white'}>نام خانوادگی</Th>
                    <Th textColor={'white'}>کدملی</Th>
                    <Th textColor={'white'}>آدرس</Th>
                    <Th textColor={'white'}>متن پیامک</Th>
                    <Th textColor={'white'}>آدرس محل کار</Th>
                    <Th textColor={'white'}>شماره تلفن</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {dataSms?.data && Object?.values(dataSms?.data)?.map((item, index) => (
                    <Tr>
                      <Td textColor={'white'}>{index + 1}</Td>
                      <Td textColor={'white'}>{item?.first_name}</Td>
                      <Td textColor={'white'}>{item?.last_name}</Td>
                      <Td textColor={'white'}>{item?.national_number}</Td>
                      <Td textColor={'white'}>{item?.address}</Td>
                      <Td textColor={'white'}>پیامک کشف حجاب</Td>
                      <Td textColor={'white'}>{item?.work_address}</Td>
                      <Td textColor={'white'}>{item?.phone_number}</Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          </VStack>
          {
            (dataSms?.total_counts > 5) && <Pagination currentPage={parseInt(filters?.page)}
              totalPages={(dataSms?.total_counts) / 10}
              onPageChange={handlePageChange}
              limitPage={6}
            />
          }
        </VStack>
      </HStack>


    </MainLayout>

  )
}

export default Info
