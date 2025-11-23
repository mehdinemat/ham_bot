import { Box, GridItem, HStack, SimpleGrid, Skeleton, Stack, Text, VStack, useDisclosure } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination2'
import SubArchive from '../../components/ui/sub-archive'
import SubLayout from '../../components/ui/sub-layout'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import MainLayout from '../../components/ui/main-layout'
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import FilterDrawer from '../../components/FilterDrawer'
import Headerpages from '../../components/Headerpages'

const Tagged = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()

  const [filters, setFilters] = useQueryParams({
    size: withDefault(NumberParam, 6),
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    id: withDefault(StringParam, ''),
    date: withDefault(StringParam, ''),
    page: withDefault(NumberParam, 1),
    option: withDefault(BooleanParam, 1),
    menu: withDefault(BooleanParam, true),
    force_analyze: withDefault(BooleanParam, false),
    sort_field: withDefault(StringParam, '')
  })
  const [mounted, setMounted] = useState(false)
  const [isStreaming, setStreaming] = useState(false)
  const [params, setParams] = useState('')
  const [kind, setKind] = useState(false)
  const [windowSize, setWindowSize] = useState('')


  useEffect(() => {
    setParams({
      size: filters?.size,
      name: filters?.name || '',
      phone_number: filters?.phone_number || '',
      id: filters?.id || '',
      date: filters?.date || '',
      page: filters?.page,
      force_analyze: filters?.force_analyze || false,
      sort_field: filters?.sort_field || 'created_at'
    })
  }, [filters])

  useEffect(() => {
    setWindowSize(window.innerWidth)
  }, [])


  const { data: dataArchive1, isLoading: isLoadingArchive, error: errorArchive, mutate: mutateArchive } = useSWR(`/v2/stream/archive_medias?${new URLSearchParams(params)}&status=completed`)

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };

  return (
    <MainLayout>
      <HStack className='taggedBg' backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'}>
        {/* <SubLayout /> */}
        <FilterDrawer isOpen={isOpen} onClose={onClose} title={'فیلم های برچسب خورده'} sidebar={<SubLayout mounted={mounted} setMounted={setMounted} setStreaming={setStreaming} isStreaming={isStreaming} setKind={setKind} kind={kind} />} />

        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'hidden'} justifyContent={'space-between'} h={'100vh'} alignItems={"stretch"}>
          <VStack w="100%" h="calc(100vh - 25px)" alignItems="stretch" spacing={4}>
            <VStack w={"100%"} flex={1} alignItems={"stretch"} spacing={4} overflowY={"auto"}>
              <Headerpages filterButton={onOpen} title={'فیلم های برچسب خورده'} />
              {isLoadingArchive
                ? <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'} h={'auto'} paddingY={'20px'} px={'20px'}>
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
                        <Stack w={'100%'} alignItems={'center'}>
                          <Skeleton
                            my={2}
                            height='30px'
                            w={'60%'}
                            borderRadius={'50px'} />
                        </Stack>
                      </GridItem>
                    ))
                  }
                </SimpleGrid>
                : <SimpleGrid columns={{ base: 1, md: 1, lg: 2, xl: windowSize > 1700 ? 4 : windowSize > 900 ? 3 : windowSize > 700 ? 2 : 1 }} spacing={4} w={'100%'}  >
                  {
                    dataArchive1?.data?.map((item, index) => (
                      <CameraCard type={'tagged'} item={item} key={index + (6 * (filters?.page - 1))} />

                    ))
                  }
                </SimpleGrid>}
            </VStack>
            <Pagination
              currentPage={filters?.page}
              totalPages={Math.ceil((dataArchive1?.total_counts) / 10)}
              onPageChange={handlePageChange}
              totalCount={dataArchive1?.total_counts}
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>


  )
}

export default Tagged
