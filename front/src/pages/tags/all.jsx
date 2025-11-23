import { Button, Grid, GridItem, HStack, SimpleGrid, Skeleton, Stack, Tab, TabList, Tabs, Text, VStack, useDisclosure } from '@chakra-ui/react'
import React, { useEffect, useMemo, useState } from 'react'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination2'
import SubArchive from '../../components/ui/sub-archive'
import SubLayout from '../../components/ui/sub-layout'
import SubFrame from '../../components/ui/sub-frame'
import FrameCard from '../../components/card/frame-card'
import FaceCard from '../../components/card/face-card'
import { useParams } from 'react-router-dom'
import { ArrayParam, BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import MainLayout from '../../components/ui/main-layout'
import FilterDrawer from '../../components/FilterDrawer'
import Headerpages from '../../components/Headerpages'
import _ from 'lodash'
import { PiColumnsPlusLeftDuotone } from 'react-icons/pi'

const All = () => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [params, setParams] = useState('')
  const param = useParams()
  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    agent_phone_number: withDefault(StringParam, ''),
    name: withDefault(StringParam, ''),
    size: withDefault(NumberParam, 10),
    detect: withDefault(BooleanParam, false),
    option: withDefault(BooleanParam, 1),
    has_identity: withDefault(BooleanParam, false),
    menu: withDefault(BooleanParam, true),
    findface: withDefault(BooleanParam, true),
    kind: withDefault(StringParam, 'video-offline'),
    polygon: withDefault(ArrayParam, []),
    gender: withDefault(BooleanParam, true),
    hijab: withDefault(BooleanParam, true),
    classifier: withDefault(ArrayParam, []),
    video_id: withDefault(StringParam, ''),
    tab: withDefault(NumberParam, 0),
    nudities: withDefault(ArrayParam, []),
    gender: withDefault(ArrayParam, []),
    hijab: withDefault(ArrayParam, []),
    classifier: withDefault(ArrayParam, []),
    label_review_model_name: withDefault(ArrayParam, []),
    description: withDefault(ArrayParam, []),
    editor_id: withDefault(StringParam, '0'),
    edited_type: withDefault(StringParam, 'all')
  })

  const { data: allFrame, isLoading: isLoadingFrame, error: errorFram, mutate: mutateFilterProcess } = useSWR(`/v2/analyze/filter_process?video_id=&${new URLSearchParams(params)}`)

  const { data: UsersList, isLoading: isLoadingList, mutate: mutateUserList } = useSWR(`/v2/analyze/editor`)

  const ids = useMemo(() => allFrame?.data?.map((it) => (it?.id)), [allFrame])

  const { data: smsStatus, isLoading: isLoadingStatus } = useSWR(`/v2/analyze/sms_status?ids=${ids}`)

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };


  useEffect(() => {
    const next = {
      page: filters?.page,
      agent_phone_number: filters?.agent_phone_number,
      name: filters?.name,
      size: filters?.size,
      detect: !filters?.detect,
      has_identity: filters?.has_identity,
      kind: filters?.kind,
      polygon: filters?.polygon?.toString(),
      video_id: filters?.video_id,
      is_unique: !filters?.tab,
      // hijab: filters?.hijab?.toString(),
      // gender: filters?.gender?.toString(),
      nudities: filters?.nudities?.toString(),
      // gender: filters?.gender?.toString(),
      // hijab: filters?.hijab?.toString(),
      classifier: filters?.classifier?.toString(),
      editor_id: filters?.editor_id?.toString(),
      edited_type: filters?.edited_type?.toString(),
      label_review_model_name: filters?.label_review_model_name?.toString(),
      description: filters?.description?.toString(),
    }
    console.log(next)
    if (!_.isEqual(next, params)) {
      setParams(next)
    }
  }, [filters])

  return (
    <MainLayout>
      <HStack className='taggedBg' backgroundColor={'#f1f5f9'} >
        <FilterDrawer size='xl' isOpen={isOpen} onClose={onClose} title={'فیلم های برچسب خورده'} sidebar={<SubFrame multiSubNav frameFilters={filters} UsersList={UsersList} setFrameFilters={setFilters} />} />

        <VStack
          marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'}
          transition={'.5s'}
          minH={'100vh'}
          maxH={'100vh'}
          paddingY={'20px'}
          px={'20px'}
          w={'100%'}
          gap={'20px'}
          overflow={'hidden'}
          align="stretch"
        >
          <VStack w="100%" h="calc(100vh - 25px)" alignItems="stretch" spacing={4}>
            <VStack w={'100%'} alignItems={'start'} flex={1} overflowY={"auto"}>

              <Headerpages filterButton={onOpen} title={'فریم های برچسب خورده'} charge={true} />
              <Tabs variant='soft-rounded' colorScheme='blue' onChange={e => setFilters({ tab: e })}>
                <TabList>
                  <Tab>منحصر به فرد</Tab>
                  <Tab>همه</Tab>
                </TabList>
              </Tabs>
              {isLoadingFrame
                ? <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'} h={'600px'} paddingY={'20px'} px={'20px'}>
                  {
                    Array(6).fill().map((item, idx) => (
                      <GridItem key={`skeleton-${idx}`}>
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
                :

                <SimpleGrid columns={filters?.findface ? [2, 2, 1] : [1, 2, 2, 3, 4]} spacing={'30px'} w={'100%'} mb={'10px'}>
                  {/* {
                    console.log(Object.keys(smsStatus)?.includes(item?.id) , item?.id)
                  } */}
                  {
                    allFrame?.data?.map((item) => (
                      <FaceCard key={item?.id} item={item} mutate={mutateFilterProcess} sms={Object.keys(smsStatus || [])?.includes(item?.id)} smsList={Object?.values(smsStatus?.[item?.id] || [])} />
                    ))
                  }
                </SimpleGrid>}
            </VStack>
            <Pagination
              currentPage={filters?.page}
              totalPages={Math.ceil((allFrame?.total_counts) / 10)}
              onPageChange={handlePageChange}
              totalCount={allFrame?.total_counts}
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default All
