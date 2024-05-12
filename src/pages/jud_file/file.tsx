import React, { useEffect, useState } from 'react'
import BaseCard from '../../components/activity/baseCard'
import MainLayout from '../../components/ui/main-layout'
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
} from '@chakra-ui/react'
import { BooleanParam, NumberParam, useQueryParams, withDefault } from 'use-query-params'
import SubLayout from '../../components/ui/sub-layout'
import useSWR from 'swr'
import Pagination from '../../components/Pagination'
import HeaderPages from '../../components/Headerpages'
import FilterDrawer from '../../components/FilterDrawer'
const File = () => {

  const { isOpen, onOpen, onClose } = useDisclosure()

  const [windowSize, setWindowSize] = useState('')
  const [filters, setFilters] = useQueryParams({
    option: withDefault(BooleanParam, 1),
    page: withDefault(NumberParam, 1),
    menu: withDefault(BooleanParam, true)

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
      <HStack className='taggedBg' backgroundColor={'#f1f5f9'}>

        <FilterDrawer isOpen={isOpen} onClose={onClose} title={'فعالیت جامعه هدف'} sidebar={<SubLayout />} />

        <VStack marginRight={filters?.menu ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <HeaderPages filterButton={onOpen}  title={'فعالیت جامعه هدف'}/>
          <SimpleGrid columns={{ base: 2, md: 2, lg: 2, xl: windowSize > 1700 ? 5 : filters?.menu ? 3 : 4 }} spacing={4} overflow={'hidden'}>
            {
              videoIds && dataUserList?.data?.map((item) => (
                <BaseCard item={item} userTarget={userTarget?.data}  fileJud={true}/>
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
