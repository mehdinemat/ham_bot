import { GridItem, HStack, SimpleGrid, Skeleton, VStack, useDisclosure } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import CameraCard from '../components/card/camera-card'
import Pagination from '../components/Pagination2'
import SubArchive from '../components/ui/sub-archive'
import { BooleanParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import MainLayout from '../components/ui/main-layout'
import FilterDrawer from '../components/FilterDrawer'
import Headerpages from '../components/Headerpages'
const ArchiveMovie = () => {

  // const [params, setParams] = useState('')
  const [windowSize, setWindowSize] = useState('')
  const { isOpen, onOpen, onClose } = useDisclosure()




  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    cam_id: withDefault(StringParam, ''),
    national_code: withDefault(StringParam, ''),
    date: withDefault(StringParam, ''),
    page: withDefault(StringParam, 1),
    unseen: withDefault(BooleanParam, false),
    deleted: withDefault(BooleanParam, false),
    confirmed: withDefault(BooleanParam, false),
    camera: withDefault(BooleanParam, false),
    contention: withDefault(BooleanParam, false),
    size: withDefault(StringParam, 6),
    option: withDefault(BooleanParam, 1),
    menu: withDefault(BooleanParam, true),
    show_police_camera: withDefault(BooleanParam, 0)
  })

  // useEffect(() => {
  //   setParams({
  //     name: filters?.name,
  //     phone_number: filters?.phone_number,
  //     cam_id: filters?.cam_id,
  //     national_code: filters?.national_code,
  //     date: filters?.date,
  //     page: filters?.page,
  //     unseen: filters?.unseen,
  //     deleted: filters?.deleted,
  //     confirmed: filters?.confirmed,
  //     camera: filters?.camera,
  //     contention: filters?.contention,
  //     size: filters?.size || 6,
  //     show_police_camera: filters?.show_police_camera
  //   })
  // }, [filters])

  const { data: dataArchive1, isLoading: isLoadingArchive, mutate: mutateArchive } = useSWR(`/v2/stream/archive_medias?media_type=video&page=${filters?.page}`, null, { refreshInterval: 2000 })

  useEffect(() => {
    setWindowSize(window.innerWidth)
  }, [])



  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };

  return (
    <MainLayout>
      <HStack w={'100%'} className='taggedBg' backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} >

        <FilterDrawer isOpen={isOpen} onClose={onClose} title={'فیلم آرشیو شده'} sidebar={<SubArchive />} size='sm' />

        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'hidden'} justifyContent={'space-between'} h={'100vh'} alignItems={"stretch"}>
          <VStack w="100%" h="calc(100vh - 25px)" alignItems="stretch" spacing={4}>
            <VStack w={'100%'} alignItems={'start'} flex={1} overflowY={"auto"} overflowX={"hidden"}>
              <Headerpages filterButton={onOpen} title={'فیلم آرشیو شده'} upload={true} mutate={mutateArchive} />

              {isLoadingArchive
                ? <SimpleGrid columns={{ base: 2, md: 2, lg: 2, xl: parseInt(windowSize) > 1700 ? 4 : parseInt(windowSize) > 900 ? 3 : parseInt(windowSize) > 700 ? 2 : 1 }} spacing={4} w={'100%'} h={'auto'} paddingY={'20px'} px={'20px'}>
                  {
                    Array(6).fill().map((item, index) => (
                      <GridItem key={index}>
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
                : <SimpleGrid columns={{ base: 1, md: 1, lg: 2, xl: windowSize > 1700 ? 4 : windowSize > 900 ? 3 : windowSize > 700 ? 2 : 1 }} spacing={4} w={'100%'}  >
                  {
                    dataArchive1?.data?.map((item) => (
                      <CameraCard key={item?.id} type={'archive'} item={item} />
                    ))
                  }
                </SimpleGrid>}


            </VStack>
            <Pagination 
              currentPage={parseInt(filters?.page)}
              totalPages={Math.ceil((dataArchive1?.total_counts) / 6)}
              onPageChange={handlePageChange}
              totalCount={dataArchive1?.total_counts}
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>


  )
}

export default ArchiveMovie
