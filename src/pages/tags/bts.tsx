import { Grid, HStack, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination'
import SubArchive from '../../components/ui/sub-archive'
import SubLayout from '../../components/ui/sub-layout'
import SubFrame from '../../components/ui/sub-frame'
import FrameCard from '../../components/card/frame-card'
import FaceCard from '../../components/card/face-card'
import { useParams } from 'react-router-dom'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import MainLayout from '../../components/ui/main-layout'

const colors = ['red', 'green']

const Bts = () => {

  const [params, setParams] = useState('')
  const param = useParams()
  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    agent_phone_number: withDefault(StringParam, ''),
    agent_family: withDefault(StringParam, ''),
    size: withDefault(NumberParam, 6),
    detect: withDefault(BooleanParam, false),
    option: withDefault(BooleanParam, 1),
    has_identity: withDefault(BooleanParam, false),
    

  })



  const { data: dataUserVidoe, isLoading: isLoadingVideo, error: errorUserVideo } = useSWR(`/v1/analyze/agent_detection?video_id=&${new URLSearchParams(params)}`)


  const handlePageChange = (pageNumber) => {
    // setCurrentPage(pageNumber);
    setFilters({ page: pageNumber })
    // You can also fetch data from backend based on the selected page number
  };

  useEffect(() => {
    setParams({
      page: filters?.page,
      agent_phone_number: filters?.agent_phone_number,
      agent_family: filters?.agent_family,
      size: filters?.size,
      detect: filters?.detect,
      has_identity:filters?.has_identity
    })
  }, [filters])

  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  return (
    <MainLayout>
      <VStack w={'100%'} h={'100%'} backgroundColor={'#00001C'}>
        <HStack>
          <SubFrame />
          <VStack marginRight={filters?.option ? '480px' : '250px'} transition={'.5s'} paddingY={'30px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'} h={'100vh'} >
            <HStack w={'100%'} justifyContent={'space-between'}>

            </HStack>
            <VStack h={'100%'} justifyContent={'space-between'} w={'100%'} height={'100%'}>
              <SimpleGrid columns={[1, 1, 1]} spacing={8} w={'100%'}  >

                {/* <FrameCard  /> */}
                {
                  dataUserVidoe?.data?.map((item) => (
                    <FaceCard item={item} color={colors?.[getRandomInt(2)]} bts={true} />
                  ))
                }
              </SimpleGrid>
              <Pagination currentPage={filters?.page}
                totalPages={dataUserVidoe?.total_counts / 10}
                onPageChange={handlePageChange}
              />
            </VStack>
          </VStack>
        </HStack>
      </VStack>
    </MainLayout>


  )
}

export default Bts
