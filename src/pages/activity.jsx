import React, { useEffect, useState } from 'react'
import BaseCard from '../components/activity/baseCard'
import MainLayout from '../components/ui/main-layout'
import {
  HStack, SimpleGrid, VStack, Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  Button,
  Input,
  GridItem,
  Skeleton,
  IconButton,
} from '@chakra-ui/react'
import { BooleanParam, NumberParam, useQueryParams, withDefault } from 'use-query-params'
import SubLayout from '../components/ui/sub-layout'
import useSWR from 'swr'
import Pagination from '../components/Pagination2'
import HeaderPages from '../components/Headerpages'
import FilterDrawer from '../components/FilterDrawer'
import { IoPlay } from 'react-icons/io5'
import { IoIosPause } from 'react-icons/io'
const Activity = () => {

  const { isOpen, onOpen, onClose } = useDisclosure()
  const [stopRequest, setStopRequest] = useState(false)

  const [windowSize, setWindowSize] = useState('')
  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1),
    page: withDefault(NumberParam, 1),
    menu: withDefault(BooleanParam, true)
  })

  const [videoIds, setVideoIds] = useState('')

  const { data: dataTarget, isLoading: isLoadingTarget, error: errorTarget, mutate: mutateTarget } = useSWR(`/v2/analyze/target_process?page=${filters?.page}&per_page=12`, {
    refreshInterval: stopRequest ? 0 : 2000, // Pause when stopRequest is true
    revalidateOnFocus: false, // Optional: disable revalidation on focus
  })
  const { data: userTarget } = useSWR(videoIds && `/v2/analyze/find_video_from_process_frame?target_id=${videoIds.toString()}`)


  useEffect(() => {
    setVideoIds(dataTarget?.data?.flatMap((item) => (
      item?.related_items?.map((it) => (it?._source?.video_id))
    )))
  }, [dataTarget])

  useEffect(() => {
    setWindowSize(window.innerWidth)
  }, [])

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };

  return (
    <MainLayout>

      <HStack className='taggedBg' backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'}>

        <FilterDrawer isOpen={isOpen} onClose={onClose} title={'فعالیت جامعه هدف'} sidebar={<SubLayout />} />

        <VStack marginRight={filters?.menu ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'hidden'} alignItems={"stretch"} justifyContent={'space-between'} h={'100vh'}>
          <VStack w="100%" h="calc(100vh - 25px)" alignItems="stretch" spacing={4}>
            <VStack w={'100%'} alignItems={'start'} justifyContent={"space-between"} flex={1} overflowY={"auto"}>
              <HeaderPages filterButton={onOpen} title={'فعالیت جامعه هدف'} setStopRequest={setStopRequest} stopRequest={stopRequest} stopActivity={true} />

              {isLoadingTarget
                ? <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'} minH={'100vh'} paddingY={'20px'} px={'20px'}>
                  {
                    Array(6).fill().map((item) => (
                      <GridItem>
                        <HStack>
                          <Skeleton
                            height='50px'
                            w={'50px'}
                            borderRadius={'50px'}
                          />
                          <VStack w={'50%'} h={'100%'} >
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
                          </VStack>
                        </HStack>
                        <Skeleton
                          my={2}
                          height='10px'
                          w={'60%'}
                          borderRadius={'50px'} />
                        <Skeleton
                          my={2}
                          height='10px'
                          w={'60%'}
                          borderRadius={'50px'} />
                        <Skeleton
                          my={2}
                          height='10px'
                          w={'60%'}
                          borderRadius={'50px'} />
                        <Skeleton
                          my={2}
                          height='10px'
                          w={'60%'}
                          borderRadius={'50px'} />
                        <Skeleton
                          my={2}
                          height='100px'
                          w={'100%'}
                          borderRadius={'10px'} />
                      </GridItem>
                    ))
                  }
                </SimpleGrid>
                :
                <VStack w={'100%'} alignItems={'start'}>

                  <SimpleGrid w={'100%'} columns={{ base: 2, md: 2, lg: 2, xl: parseInt(windowSize) > 1700 ? 4 : filters?.menu ? 2 : 4 }} spacing={4} overflow={'hidden'}>

                    {
                      videoIds && dataTarget?.data?.map((item) => (
                        <BaseCard item={item} userTarget={userTarget?.data} />
                      ))
                    }
                  </SimpleGrid>
                </VStack>
              }
            </VStack>

            <Pagination 
              currentPage={parseInt(filters?.page)}
              totalPages={Math.ceil((dataTarget?.total_counts) / 12)}
              onPageChange={handlePageChange}
              totalCount={dataTarget?.total_counts}
              textSize='13px'
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Activity
