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
import FilterDrawer from '../../components/FilterDrawer'
import Headerpages from '../../components/Headerpages'
import shahr from '../../shapefiles/shahr.json'
import _ from 'lodash'


const entezami = [
  'cam-mz-bridge',
  'cam-mz-bs',
  'cam-khz-9',
  'cam-khz-8',
  'cam-khz-7',
  'cam-khz-6',
  'cam-khz-5',
  'cam-khz-4',
  'cam-khz-3',
  'cam-khz-2',
  'cam-khz-1',
  'cam-khs-1',
  'cam-kish-1',
  'cam-kish-2',
  'cam-kish-3',
  'cam-kish-4',
  'cam-kish-5',
  'cam-kish-6',
]

const Entezami = () => {
  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()

  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1),
    menu: withDefault(BooleanParam, true)
  })
  const { data: dataCamera, isLoading: isLoadingCamera, error: errorCamera } = useSWR(`/v2/stream/camera_manager?kind=online`)

  const handlePageChange = (pageNumber) => {
    // setCurrentPage(pageNumber);
    // setFilters({ page: pageNumber })
    // You can also fetch data from backend based on the selected page number
  };
  return (
    <MainLayout>
      <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} minH={'100vh'}>
        <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'دوربین های آنلاین انتظامی'} sidebar={<SubLayout />} />

        <VStack marginRight={filters?.menu ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'} h={'100%'}>
          <Headerpages filterButton={onOpenFilter} title={'دوربین های آنلاین انتظامی'} />

          <HStack w={'100%'} justifyContent={'space-between'}>

          </HStack>
          <VStack h={'100%'} w={'100%'} justifyContent={'space-between'}>
            <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'}  >
              {
                Array(17)?.fill()?.map((item, index) => (
                  <CameraCard type={'entezami'} item={dataCamera?.police?.[index]?.camera_id} />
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
