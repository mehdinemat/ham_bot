import { GridItem, HStack, SimpleGrid, Skeleton, Text, VStack, useDisclosure } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import CameraCard from '../components/card/camera-card'
import Pagination from '../components/Pagination'
import SubArchive from '../components/ui/sub-archive'
import { BooleanParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import MainLayout from '../components/ui/main-layout'
import FilterDrawer from '../components/FilterDrawer'
import Headerpages from '../components/Headerpages'
const Archive = () => {

  const [params, setParams] = useState('')
  const limitPage = 9
  const [windowSize, setWindowSize] = useState('')
  const { isOpen, onOpen, onClose } = useDisclosure()

  const { data: dataArchive, isLoading, error, mutate } = useSWR(`/v1/camera_manager/archive_video?${new URLSearchParams(params)}`, { refreshInterval: 5000 })
  const { data: dataUser, isLoading: isLoadingUser, error: errorUser } = useSWR('/v1/camera_manager/get_camera_id_to_name?all=true', { refreshInterval: 5000, populateCache: true })

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    cam_id: withDefault(StringParam, ''),
    national_code: withDefault(StringParam, ''),
    date: withDefault(StringParam, ''),
    page: withDefault(StringParam, 1),
    unseen: withDefault(BooleanParam, true),
    deleted: withDefault(BooleanParam, false),
    confirmed: withDefault(BooleanParam, false),
    camera: withDefault(BooleanParam, false),
    contention: withDefault(BooleanParam, false),
    size: withDefault(StringParam, 6),
    option: withDefault(BooleanParam, 1),
    menu: withDefault(BooleanParam, true)

  })

  useEffect(() => {
    setParams({
      name: filters?.name,
      phone_number: filters?.phone_number,
      cam_id: filters?.cam_id,
      national_code: filters?.national_code,
      date: filters?.date,
      page: filters?.page,
      unseen: filters?.unseen,
      deleted: filters?.deleted,
      confirmed: filters?.confirmed,
      camera: filters?.camera,
      contention: filters?.contention,
      size: filters?.size || 6
    })
  }, [filters])

  useEffect(() => {
    setWindowSize(window.innerWidth)
    console.log(window.innerWidth)
  }, [])


  const handlePageChange = (pageNumber) => {
    // setCurrentPage(pageNumber);
    setFilters({ page: pageNumber })
    // You can also fetch data from backend based on the selected page number
  };

  return (
    <MainLayout>
      <HStack w={'100%'} className='taggedBg' backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} >

        <FilterDrawer isOpen={isOpen} onClose={onClose} title={'فعالیت جامعه هدف'} sidebar={<SubArchive />} />

        <VStack marginRight={filters?.menu ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'} minH={'100vh'}>
          <VStack h={'100%'} justifyContent={'space-between'} w={'100%'}>
          <Headerpages filterButton={onOpen} title={'فیلم های آرشیو شده'} />

            {isLoading
              ? <SimpleGrid columns={{ base: 2, md: 2, lg: 2, xl: windowSize > 1700 ? 4 : 3 }} spacing={4} w={'100%'} h={'auto'} paddingY={'20px'} px={'20px'}>
                {
                  Array(6).fill().map((item) => (
                    <GridItem>
                      <Skeleton
                        height='150px'
                        w={'100%'}
                        borderRadius={'50px'}
                      />
                       <Skeleton
                      my={2}
                      height='10px'
                      w={'100%'}
                      borderRadius={'50px'} />
                    <Skeleton
                      my={2}
                      height='10px'
                      w={'100%'}
                      borderRadius={'50px'} />
                    <Skeleton
                      my={2}
                      height='10px'
                      w={'100%'}
                      borderRadius={'50px'} />
                    </GridItem>
                  ))
                }
              </SimpleGrid>
              : <SimpleGrid columns={{ base: 2, md: 2, lg: 2, xl: windowSize > 1700 ? 4 : 3 }} spacing={4} w={'100%'}  >
                {
                  dataArchive?.data?.map((item) => (
                    <CameraCard type={'archive'} item={item} dataUser={dataUser} />
                  ))
                }
              </SimpleGrid>}


          </VStack>
            <Pagination currentPage={parseInt(filters?.page)}
              totalPages={(dataArchive?.total_count) / 6}
              onPageChange={handlePageChange}
              limitPage={6}
            />
        </VStack>
      </HStack>
    </MainLayout>


  )
}

export default Archive
