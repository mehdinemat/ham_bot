import React, { useEffect, useState } from 'react'
import BaseCard from '../../components/activity/baseCard'
import MainLayout from '../../components/ui/main-layout'
import { HStack, SimpleGrid, VStack } from '@chakra-ui/react'
import { BooleanParam, NumberParam, useQueryParams, withDefault } from 'use-query-params'
import SubLayout from '../../components/ui/sub-layout'
import useSWR from 'swr'
import Pagination from '../../components/Pagination'
const File = () => {
  const [windowSize, setWindowSize] = useState('')
  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1),
    page: withDefault(NumberParam, 1)

  })
  const [videoIds, setVideoIds] = useState('')
  const { data: dataUserList, isLoading: isLoadingUserList, error: errorUserList } = useSWR(`/v1/analyze/target_list_detection?page=${filters?.page}`)
  const { data: userTarget, isLoading: isLoadingTarget, error: errorTarget } = useSWR(videoIds && `/v1/analyze/target_detection?target_id=${videoIds.toString()}`)

  useEffect(() => {
    setVideoIds(dataUserList?.data?.map((item) => (
      item?.id
    )))
  }, [dataUserList])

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
      <HStack className='taggedBg'  backgroundColor={'#00001C'}>
        <SubLayout />
        <VStack marginRight={filters?.option ? '470px' : '250px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <SimpleGrid columns={{ base: 2, md: 2, lg: 2, xl: windowSize > 1700 ? 3: 2}} spacing={4} w={'100%'}  >
            {
              videoIds && dataUserList?.data?.map((item) => (
                <BaseCard item={item} userTarget={userTarget?.data} fileJud={true} />
              ))
            }

          </SimpleGrid>
          {
            (dataUserList?.total_counts > 5) && <Pagination currentPage={parseInt(filters?.page)}
              totalPages={(dataUserList?.total_counts) / 10}
              onPageChange={handlePageChange}
              limitPage={6}
            />
          }
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default File
