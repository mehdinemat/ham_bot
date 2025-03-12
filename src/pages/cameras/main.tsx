import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button, useDisclosure, Modal, ModalOverlay, ModalBody, ModalContent, Skeleton, Grid, GridItem, Card, Tabs, TabList, Tab, TabPanels, TabPanel, Input, InputGroup, InputRightElement, UnorderedList, Checkbox, useToast, Tooltip } from '@chakra-ui/react'
import CameraCard from '../../components/card/camera-card'
import { IoIosArrowBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import SubLayout from '../../components/ui/sub-layout';
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import React, { useState, useRef, useEffect } from 'react'
import useSWR from 'swr';
import MainLayout from '../../components/ui/main-layout';
import DrawerSetting from '../../components/DrawerSetting';
import Player1 from '../../components/players';
import Headerpages from '../../components/Headerpages';
import FilterDrawer from '../../components/FilterDrawer';
import { IoRefresh, IoSearch } from 'react-icons/io5';
import Pagination from '../../components/Pagination'
import { DebouncedInput } from '../../components/base/input';
import { MdOutlineVideoCameraFront } from 'react-icons/md';
import useMutation from 'swr/mutation'
import axios from 'axios';
import { baseUrl } from '../../components/lib/api';
import Player from '../../components/players'
import { MdOutlineResetTv } from "react-icons/md";

const entezami = [
  'cam-mz-bridge',
  'cam-mz-bs',
  'cam-khz-9',
  'cam-khz-8',
  'cam-khz-7',
  'cam-khz-6',
  'cam-khz-5',
  'cam-khz-4',
  'cam-khz-3',
  'cam-khz-2',
  'cam-khz-1',
  'cam-khs-1',
  'cam-kish-1',
  'cam-kish-2',
  'cam-kish-3',
  'cam-kish-4',
  'cam-kish-5',
  'cam-kish-6',
]

const updateRequest = (url, { arg: { id, ...data } }) => {

  return axios.put(baseUrl + url + id, data, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
  // return axios.put(baseUrl + url + arg)
}

const Main = () => {

  const [params, setParams] = useState(null)
  const [firstFetching, setFirstFetching] = useState(false)
  const { isOpen, onClose, onOpen } = useDisclosure()

  const [streamCheck, setStreamCheck] = useState(0)
  const [streamList, setStreamList] = useState([])

  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()
  const { isOpen: isOpenModal, onClose: onCloseModal, onOpen: onOpenModal } = useDisclosure()
  const toast = useToast()

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, '') || '',
    phone_number: withDefault(StringParam, '') || '',
    id: withDefault(StringParam, '') || '',
    national_number: withDefault(StringParam, '') || '',
    city: withDefault(StringParam, '') || '',
    date: withDefault(StringParam, '') || '',
    option: withDefault(BooleanParam, 1),
    stream: withDefault(NumberParam, 0),
    stream_id: withDefault(StringParam, ''),
    menu: withDefault(BooleanParam, true),
    page: withDefault(NumberParam, 1),
    search: withDefault(StringParam, ''),
    camera_selected: withDefault(StringParam, '1'),
    selected_camera: withDefault(StringParam, ''),
    number_camera: withDefault(NumberParam, 0)

  })

  const { data: dataCamera, isLoading: isLoadingCamera, error: errorCamera } = useSWR(`/v2/stream/camera_manager?kind=online`, null, {
    refreshInterval: 5000, onSuccess: (data) => {
      if (streamList?.length <= data?.phone?.length || streamCheck >= 2) {
        setStreamList(data?.phone)
        setStreamCheck(0)
      } else {
        setStreamCheck(streamCheck + 1)
      }
    }
  },)

  const { data: dataCameraStream, isLoading, mutate } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&limit=3&page=${filters?.page}`, null, { revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false })
  const { data: dataCameraStream2, isLoading: isLoadingStream, mutate: mutateStream } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}`)
  const { data: dataUpdate, isLoading: isLoadingUpdate, mutate: mutateUpdate } = useSWR('/v2/stream/update_hls', null, {
    refreshInterval: false, refreshWhenHidden: false, revalidateOnMount: false, revalidateOnFocus: false, revalidateIfStale: false
  })
  const { data: dataReset, isLoading: isReset, mutate: mutateReset } = useSWR('/v2/stream/reset_hls', null, {
    refreshInterval: false, refreshWhenHidden: false, revalidateOnMount: false, revalidateOnFocus: false, revalidateIfStale: false
  })

  const { trigger: triggerCameraUpdate, isLoading: isLoadingUpdateProcess } = useMutation('/v2/stream/', updateRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      mutate()
      mutateStream()
    }
  })



  useEffect(() => {
    setParams({
      name: filters?.name,
      phone_number: filters?.phone_number,
      id: filters?.id,
      national_number: filters?.national_number,
      city: filters?.city,
      date: filters?.date,
    })
  }, [filters])

  const [cameras, setCameras] = useState({})

  useEffect(() => {
    if (!isOpenModal) {
      setFilters({ stream_id: '' })
    }
  }, [isOpenModal])

  const handleCLickRefresh = () => {
    mutateUpdate()
  }
  const handleClickResetStream = () => {
    mutateReset()
  }

  const handleEntezamiPageChange = (e) => {
    setFilters({ page: e })
  }


  useEffect(() => {
    if (dataCameraStream?.data && !firstFetching) {
      setFirstFetching(true)
      setFilters({ selected_camera: dataCameraStream?.data?.[0]?.id })
    }
  }, [dataCameraStream?.data])

  useEffect(() => {
    setFilters({ page: Math.ceil(filters?.number_camera / 3) || 1 })
  }, [filters?.selected_camera])

  useEffect(() => {
    if (filters?.search) {
      setFilters({ selected_camera: dataCameraStream2?.data?.[0]?.id, page: 1 })
    }
  }, [filters?.search])


  return (
    <MainLayout>

      <Grid templateColumns='repeat(10, 1fr)' gap={6} w={'100%'} h={'100vh'} alignItems={'start'} pl={'20px'} pt={'20px'}>
        <HStack as={GridItem} colSpan={8} backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} w={'100%'} height={'100vh'} overflowY={'scroll'}>
          {/* <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout />} /> */}

          <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} justifyContent={'space-between'} mt={window.innerWidth > 1600 ? '0px' : '0px'} height={'100vh'}>
            {/* <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} /> */}
            <Tabs w={'100%'} variant='soft-rounded' colorScheme='blue'>
              <TabList>
                <HStack w={'100%'} justifyContent={'space-between'}>
                  <HStack>
                    <Tab>دوربین های آنلاین انتظامی</Tab>
                    <Tab>دوربین های آنلاین موبایل</Tab>
                    <Tab>دوربین های آنلاین خارجی</Tab>
                  </HStack>
                  <HStack>
                    <Tooltip label='رفرش'>
                      <IconButton icon={<IoRefresh />} colorScheme='blue' onClick={e => handleCLickRefresh()} />
                    </Tooltip>
                    <Tooltip label='ریست'>
                      <IconButton icon={<MdOutlineResetTv />} colorScheme='blue' onClick={e => handleClickResetStream()} />
                    </Tooltip>
                  </HStack>
                </HStack>
              </TabList>

              <TabPanels>
                <TabPanel p={0}>
                  <HStack mb={'20px'}>
                    {/* <Text color={'#0F172A'} w={'200px'} textAlign={'start'} fontSize={'22px'}>دوربین های آنلاین</Text> */}
                    {/* <IconButton icon={<IoRefresh />} colorScheme='blue' onClick={e => handleCLickRefresh()} /> */}
                    {/* 
                    <HStack w={'100%'}>
                      <Text color={'black'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'} >
                        <Link to={`/entezami`} >
                          مشاهده بیشتر
                        </Link>
                      </Text>
                      <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'#0F172A'} fontSize={'20px'} _hover={{ backgroundColor: 'none' }} />
                    </HStack> */}

                  </HStack>

                  {isLoadingCamera
                    ? <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'} h={'400px'} paddingY={'20px'} px={'20px'}>
                      {
                        Array(6).fill().map((item) => (
                          <GridItem>
                            <Skeleton
                              height='150px'
                              w={'100%'}
                              borderRadius={'50px'}
                            />
                          </GridItem>
                        ))
                      }
                    </SimpleGrid>
                    :
                    <VStack w={'100%'} >
                      {/* <CameraCard type={'entezami'} item={dataCameraStream?.data?.[0]?.hls_url} mutate={mutate} /> */}
                      <Box height={'400px'}>
                        <Player src={dataCameraStream?.data?.find?.((item) => (item?.id == filters?.selected_camera))?.hls_url} width='500px' />
                      </Box>
                      <SimpleGrid columns={[1, 1, 2, 3]} spacing={4} w={'100%'} mt={'40px'}>
                        {
                          dataCameraStream?.data?.map((item, index) => (
                            <CameraCard type={'entezami'} item={item} mutate={mutate} />
                            // <CameraCard type={'entezami'} item={dataCamera?.police?.[index]?.camera_id} />
                          ))
                        }
                      </SimpleGrid>
                    </VStack>
                  }

                  <HStack w={'100%'} alignItems={'center'} justifyContent={'center'} mt={'20px'}>
                    <Pagination currentPage={filters?.page}
                      totalPages={Math.ceil(dataCameraStream?.total) / 3}
                      onPageChange={handleEntezamiPageChange}
                    />
                  </HStack>

                </TabPanel>
                <TabPanel>

                  <HStack w={'100%'} justifyContent={'space-between'}>
                    {/* <HStack w={'100%'}>
                      <Text color={'#0F172A'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'}>
                        <Link to={`/mobile`} >
                          مشاهده بیشتر
                        </Link>
                      </Text>
                      <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'#0F172A'} fontSize={'20px'} _hover={{ backgroundColor: 'none' }} />
                    </HStack> */}
                  </HStack>
                  <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'}  >
                    {
                      streamList?.map((item) => (
                        <CameraCard type={'mobile'} item={item} />))
                    }
                  </SimpleGrid>
                </TabPanel>
                <TabPanel>

                  <HStack w={'100%'} justifyContent={'space-between'}>
                    {/* <HStack w={'100%'}>
                      <Text color={'#0F172A'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'}>
                        <Link to={`/outside`} >
                          مشاهده بیشتر
                        </Link>
                      </Text>
                      <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'#0F172A'} fontSize={'20px'} />
                    </HStack> */}
                  </HStack>
                  <SimpleGrid columns={[2, 2, 3]} spacing={4} w={'100%'}  >
                    {
                      dataCamera?.camera?.map((item) => (
                        <CameraCard type={'mobile'} item={item} />
                      ))
                    }
                  </SimpleGrid>
                </TabPanel>
              </TabPanels>
            </Tabs>

          </VStack>
        </HStack>
        <Card as={GridItem} colSpan={2} h={'100vh'} w={'100%'} padding={'10px'} variant={'outline'} overflowY={'scroll'} >
          <InputGroup >
            <Input placeholder='جست و جو...' as={DebouncedInput} color={'black'} onChange={e => setFilters({ search: e })} />
            <InputRightElement>
              <IoSearch /></InputRightElement>
          </InputGroup>
          <UnorderedList>

            {
              dataCameraStream2?.data?.map((item, index) => (
                <HStack borderBottom={'1px'} borderColor={'gray.200'} py={'10px'} w={'100%'} cursor={'pointer'} onClick={e => setFilters({ selected_camera: item?.id, number_camera: index + 1 })}>
                  <Checkbox isChecked={filters?.selected_camera == item?.id} onChange={e => {
                    if (e.target.checked) {
                      // setFilters({ selected_camera: item?.id })
                      // handleAddStream(item, item?.is_streaming)
                    } else {
                      // setFilters({ selected_camera: undefined })
                      // handleAddStream(item, item?.is_streaming)
                    }
                  }}></Checkbox>
                  <VStack w={'100%'} alignItems={'start'}>
                    <HStack w={'100%'}>
                      <Text color={'black'} textAlign={'start'}>{item?.name_1}</Text>
                    </HStack>
                    <HStack>
                      <Text >{item?.name_2}</Text>
                      <MdOutlineVideoCameraFront color='black' />
                    </HStack>
                  </VStack>
                </HStack>
              ))

            }
          </UnorderedList>

        </Card>
      </Grid>
      <DrawerSetting onOpen={onOpen} onClose={onClose} isOpen={isOpen} setFilters={setFilters} filters={filters} />

      <Modal isOpen={isOpenModal} onClose={onCloseModal}>
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>
            <Player1 src={`https://srhls.aiengines.ir/hls/${filters?.stream_id}.m3u8`} />
          </ModalBody>
        </ModalContent>
      </Modal>
    </MainLayout>
  )
}

export default Main
