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
  FormLabel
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

const Entezami = () => {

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
        <SubLayout />

        <VStack marginRight={filters?.option ? '500px' : '250px'} transition={'.5s'} paddingY={'30px'} px={'20px'} overflowY={'scroll'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} h={'100vh'} gap={'20px'}>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'white'} w={'100%'} textAlign={'start'} fontSize={'22px'}>دوربین های آنلاین انتظامی</Text>

          </HStack>
          <VStack h={'100%'} w={'100%'} justifyContent={'space-between'}>
            <SimpleGrid columns={[2, 2, 3]} spacing={8} w={'100%'}  >
              {
                dataEntezami?.map((item) => (
                  <CameraCard type={'entezami'} item={item} />
                ))
              }
            </SimpleGrid>
            {/* <Pagination currentPage={2}
            totalPages={20}
            onPageChange={handlePageChange}
          /> */}
          </VStack>
        </VStack>
      </HStack>


    </MainLayout>

  )
}

export default Entezami
