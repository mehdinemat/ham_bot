import { HStack, SimpleGrid, Text, VStack, useDisclosure } from '@chakra-ui/react'
import React, { useState } from 'react'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination';
import SubLayout from '../../components/ui/sub-layout';
import useSWR from 'swr';
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import MainLayout from '../../components/ui/main-layout';
import FilterDrawer from '../../components/FilterDrawer';
import Headerpages from '../../components/Headerpages';
const Outside = () => {

  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    option: withDefault(BooleanParam, 1),
    menu: withDefault(BooleanParam, true),
    online: withDefault(StringParam, 'all')
  })

  const [params, setParams] = useState({
    page: filters?.page
  })

  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()
  const { data: dataCamera, isLoading: isLoadingCamera, error: errorCamera } = useSWR(`/v2/stream/camera_manager?kind=online`)

  // const { data: dataMobile, isLoading, error } = useSWR(`/v1/camera_manager/camera_id_lst?${new URLSearchParams(params || '')}`, { refreshInterval: 5000 })

  // const { data: dataUser, isLoading: isLoadingUser, error: errorUser } = useSWR(`/v1/camera_manager/get_camera_id_to_name?all=true`, { refreshInterval: 5000 })

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };

  return (
    <MainLayout>
      <HStack backgroundColor={'#f1f5f9'}>
        <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'دوربین های آنلاین خارجی'} sidebar={<SubLayout />} />
        <VStack marginRight={filters?.menu ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <Headerpages filterButton={onOpenFilter} title={'دوربین های آنلاین خارجی'} />
          <VStack h={'100%'} justifyContent={'space-between'} w={'100%'} >
            {/* <SimpleGrid columns={[2, 2, 3]} spacing={4} w={'100%'}  >
              {
                dataCamera?.camera?.map((item) => (
                  <CameraCard type={'mobile'} item={item} dataUser={dataUser} />
                ))
              }
            </SimpleGrid> */}
            <Pagination currentPage={1}
              totalPages={1}
              onPageChange={handlePageChange}
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Outside
