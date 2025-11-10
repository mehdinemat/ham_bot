import { Grid, GridItem, HStack, SimpleGrid, Skeleton, Text, VStack, useDisclosure } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination2'
import SubArchive from '../../components/ui/sub-archive'
import SubLayout from '../../components/ui/sub-layout'
import SubFrame from '../../components/ui/sub-frame'
import FrameCard from '../../components/card/frame-card'
import FaceCard from '../../components/card/face-card'
import { useParams } from 'react-router-dom'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import MainLayout from '../../components/ui/main-layout'
import FilterDrawer from '../../components/FilterDrawer'
import Headerpages from '../../components/Headerpages'

const Control = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [params, setParams] = useState('')
  const [dataTag, setDataTag] = useState('')
  const param = useParams()
  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    agent_phone_number: withDefault(StringParam, ''),
    name: withDefault(StringParam, ''),
    size: withDefault(NumberParam, 6),
    detect: withDefault(BooleanParam, false),
    option: withDefault(BooleanParam, 1),
    has_identity: withDefault(BooleanParam, false),
    menu: withDefault(BooleanParam, true),
    findface: withDefault(BooleanParam, false)
  })

  const { data: allFrame, isLoading: isLoadingFrame, error: errorFram, mutate } = useSWR(`/v2/analyze/filter_process?video_id=&${new URLSearchParams(params)}&size=10&is_difference_hijab=true&is_difference_hijab=true`)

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
      has_identity: filters?.has_identity
    })
  }, [filters])

  useEffect(() => {
    setDataTag(allFrame?.data?.map((item) => ({ label: item?.hijab, id: item?.id })))
  }, [allFrame])


  return (
    <MainLayout>
      <HStack className='taggedBg' backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'}>
        <FilterDrawer isOpen={isOpen} onClose={onClose} title={'فیلم های برچسب خورده'} sidebar={<SubFrame />} />
        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} h={'100vh'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'hidden'} justifyContent={'space-between'} alignItems={"stretch"}>
          <VStack w="100%" h="calc(100vh - 20px)" alignItems="stretch" spacing={4}>
            <VStack w={'100%'} alignItems={'start'} flex={1} overflowY={"auto"}>
              <Headerpages filterButton={onOpen} title={'فریم های برچسب خورده'} />
              {isLoadingFrame
                ? <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'} h={'600px'} paddingY={'20px'} px={'20px'}>
                  {
                    Array(6).fill().map((item) => (
                      <GridItem>
                        <HStack w={'100%'} h={'100%'} alignItems={'start'}>
                          <Skeleton
                            height='100%'
                            w={'100%'}
                            borderRadius={'10px'}
                          />
                          <Skeleton
                            height='50%'
                            w={'50%'}
                            borderRadius={'10px'}
                          />
                        </HStack>
                      </GridItem>
                    ))
                  }
                </SimpleGrid>
                : <SimpleGrid columns={filters?.findface ? [2, 2, 1] : [1, 2, 2, 3, 4]} spacing={4} w={'100%'}>
                  {
                    dataTag && allFrame?.data?.map((item, index) => (
                      <FaceCard item={item} isTag={true} dataTag={dataTag} setDataTag={setDataTag} key={index} mutate={mutate} labeling={true} />
                    ))
                  }
                </SimpleGrid>}
            </VStack>
            <Pagination
              currentPage={filters?.page}
              totalPages={Math.ceil(allFrame?.total_counts / 10)}
              onPageChange={handlePageChange}
              totalCount={allFrame?.total_counts}
              textSize='13px'
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Control
