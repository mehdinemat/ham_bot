import React from 'react'
import BaseCard from '../components/activity/baseCard'
import MainLayout from '../components/ui/main-layout'
import { HStack, SimpleGrid, VStack } from '@chakra-ui/react'
import { BooleanParam, useQueryParams, withDefault } from 'use-query-params'
import SubLayout from '../components/ui/sub-layout'
import useSWR from 'swr'
const Activity = () => {
  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1)

  })

  const { data: dataUserList, isLoading: isLoadingUserList, error: errorUserList } = useSWR(`/v1/analyze/target_list_detection?page=1`)


  return (
    <MainLayout>
      <HStack className='taggedBg'>
        <SubLayout />
        <VStack marginRight={filters?.option ? '500px' : '250px'} transition={'.5s'} paddingY={'30px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <SimpleGrid columns={[2, 2, 3]} spacing={8} w={'100%'}  >
            {
              dataUserList?.data?.map((item) => (

                <BaseCard item={item} />
              ))
            }

          </SimpleGrid>
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Activity
