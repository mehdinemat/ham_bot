import { GridItem, HStack, SimpleGrid, Skeleton, VStack, useDisclosure } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import Pagination from '../../components/Pagination2'
import FaceCard from '../../components/card/face-card'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import MainLayout from '../../components/ui/main-layout'
import FilterDrawer from '../../components/FilterDrawer'
import Headerpages from '../../components/Headerpages'
import SubArchiveFrame from '../../components/ui/sub-archive-frame'

const Archive = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [params, setParams] = useState('')
  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    agent_phone_number: withDefault(StringParam, ''),
    name: withDefault(StringParam, ''),
    size: withDefault(NumberParam, 6),
    detect: withDefault(BooleanParam, false),
    option: withDefault(BooleanParam, 1),
    has_identity: withDefault(BooleanParam, false),
    menu: withDefault(BooleanParam, true),
    findface: withDefault(BooleanParam, false),
    cam_id: withDefault(StringParam, ''),
    national_number: withDefault(StringParam, ''),
    city: withDefault(StringParam, ' ')
  })

  const { data: allFrame, isLoading: isLoadingFrame } = useSWR(`/v2/analyze/filter_process?video_id=&${new URLSearchParams(params)}&size=10`)

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };

  useEffect(() => {
    setParams({
      page: filters?.page,
      agent_phone_number: filters?.agent_phone_number,
      name: filters?.name,
      size: filters?.size,
      detect: filters?.detect,
      has_identity: filters?.has_identity,
      cam_id: filters?.cam_id,
      national_number: filters?.national_number,
      city: filters?.city
    })
  }, [filters])

  return (
    <MainLayout>
      <HStack className='taggedBg' backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'}>
        <FilterDrawer isOpen={isOpen} onClose={onClose} title={'فریم های آرشیو شده'} sidebar={<SubArchiveFrame />} hasFilter={false} size='sm' />
        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} h={'100vh'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'hidden'} justifyContent={'space-between'} alignItems={"stretch"}>
          <VStack w="100%" h="calc(100vh - 25px)" alignItems="stretch" spacing={4}>
            <VStack w={'100%'} alignItems={'start'} flex={1} overflowY={"auto"}>
              <Headerpages filterButton={onOpen} title={'فریم های آرشیو شده'} />
              {isLoadingFrame
                ? <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'} h={'600px'} paddingY={'20px'} px={'20px'}>
                  {
                    Array(6).fill().map((item, index) => (
                      <GridItem key={index}>
                        <HStack w={'100%'} h={'100%'} alignItems={'start'}>
                          <Skeleton
                            height='100%'
                            w={'100%'}
                            borderRadius={'10px'}
                          />
                        </HStack>
                      </GridItem>
                    ))
                  }
                </SimpleGrid>
                : <SimpleGrid columns={filters?.findface ? [2, 2, 1] : [1, 2, 2, 3, 4]} spacing={4} w={'100%'}>
                  {
                    allFrame?.data?.map((item) => (
                      <FaceCard key={item?.id} item={item} onlyFrame={true} />
                    ))
                  }
                </SimpleGrid>}
            </VStack>
            <Pagination 
              currentPage={filters?.page}
              totalPages={Math.ceil(allFrame?.total_counts / 10)}
              onPageChange={handlePageChange}
              totalCount={allFrame?.total_counts}
              textSize='12.5px'
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Archive
