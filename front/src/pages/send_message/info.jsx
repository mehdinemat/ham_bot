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
  GridItem,
  Skeleton,
} from '@chakra-ui/react'
import React, { useState } from 'react'
import { IoIosArrowBack } from 'react-icons/io'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination2'
import SubLayout from '../../components/ui/sub-layout'
import MainLayout from '../../components/ui/main-layout'
import { IoSettingsOutline } from "react-icons/io5";
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import Headerpages from '../../components/Headerpages'


const Info = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()

  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1),
    page: withDefault(NumberParam, 1),
    menu: withDefault(BooleanParam, true),

  })
  const { data: dataSms, isLoading, error } = useSWR(`/v1/identity/identity?page=${filters?.page}`)

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };
  return (
    <MainLayout>
      <HStack className='taggedBg' backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'}>
        {/* <SubLayout /> */}
        <VStack marginRight={filters?.menu ? '250px' : '50px'} transition={'.5s'} minH={'100vh'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <VStack w={'100%'} h={'100%'}>
            <Headerpages filterButton={onOpen} title={'ارسال پیامک به جامعه هدف'} filter={false} />

            <VStack h={'100%'} w={'100%'} border={'1px'} borderColor={'gray.200'} backgroundColor="white" p={'10px'} alignItems={'start'}>
              <HStack>
                <Text color={'black'}>جست و جو:</Text>
                <Input m={'20px'} w={'200px'} textColor={'black'} />
              </HStack>
              {isLoading
                ? <SimpleGrid columns={[2, 2, 1]} spacing={4} w={'100%'} h={'auto'} paddingY={'20px'} px={'20px'}>
                  {

                    <GridItem w={'100%'}>
                      <Skeleton
                        height='50px'
                        w={'100%'}
                        borderRadius={'50px'}
                      />
                      <Skeleton
                        my={2}
                        height='20px'
                        w={'100%'}
                        borderRadius={'50px'} />
                      <Skeleton
                        my={2}
                        height='20px'
                        w={'100%'}
                        borderRadius={'50px'} />
                      <Skeleton
                        my={2}
                        height='20px'
                        w={'100%'}
                        borderRadius={'50px'} />
                      <Skeleton
                        my={2}
                        height='20px'
                        w={'100%'}
                        borderRadius={'50px'} />
                      <Skeleton
                        my={2}
                        height='20px'
                        w={'100%'}
                        borderRadius={'50px'} />
                      <Skeleton
                        my={2}
                        height='10px'
                        w={'100%'}
                        borderRadius={'50px'} />
                    </GridItem>

                  }
                </SimpleGrid>
                : <TableContainer w={'100%'}>
                  <Table variant='simple'>
                    <Thead>
                      <Tr>
                        <Th textColor={'black'}>ردیف</Th>
                        <Th textColor={'black'}>نام</Th>
                        <Th textColor={'black'}>نام خانوادگی</Th>
                        <Th textColor={'black'}>کدملی</Th>
                        <Th textColor={'black'}>شماره تلفن</Th>
                        <Th textColor={'black'}>آدرس منزل</Th>
                        <Th textColor={'black'}>متن پیامک</Th>
                        <Th textColor={'black'}>آدرس محل کار</Th>
                        <Th textColor={'black'}>تایید BTS</Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {dataSms?.data && Object?.values(dataSms?.data)?.map((item, index) => (
                        <Tr>
                          <Td textColor={'black'}>{((filters?.page - 1) * 10) + index + 1}</Td>
                          <Td textColor={'black'}>{item?.first_name}</Td>
                          <Td textColor={'black'}>{item?.last_name}</Td>
                          <Td textColor={'black'}>{item?.national_number}</Td>
                          <Td textColor={'black'}>{item?.phone_number}</Td>
                          <Td textColor={'black'}>{item?.address}</Td>
                          <Td textColor={'black'}>پیامک کشف حجاب</Td>
                          <Td textColor={'black'}>{item?.work_address}</Td>
                          <Td textColor={'black'}>دارد</Td>
                        </Tr>
                      ))}
                    </Tbody>
                  </Table>
                </TableContainer>}
            </VStack>
          </VStack>
          <Pagination 
            currentPage={parseInt(filters?.page)}
            totalPages={Math.ceil((dataSms?.total_counts) / 10)}
            onPageChange={handlePageChange}
            totalCount={dataSms?.total_counts}
          />
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Info
