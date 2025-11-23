import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button, useDisclosure, Modal, ModalOverlay, ModalBody, ModalContent, Skeleton, Grid, GridItem, Card, Tabs, TabList, Tab, TabPanels, TabPanel, Input, InputGroup, InputRightElement, UnorderedList, Checkbox, useToast, Tooltip, Icon, Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, DrawerHeader, DrawerBody, Spinner, Badge } from '@chakra-ui/react'
import CameraCard from '../../components/card/camera-card'
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Link, useLocation, useParams } from "react-router-dom";
import SubLayout from '../../components/ui/sub-layout';
import { ArrayParam, BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import React, { useState, useRef, useEffect, useMemo } from 'react'
import useSWR from 'swr';
import MainLayout from '../../components/ui/main-layout';
import DrawerSetting from '../../components/DrawerSetting';
import Player1 from '../../components/players';
import Headerpages from '../../components/Headerpages';
import FilterDrawer from '../../components/FilterDrawer';
import { IoFilter, IoMenu, IoRefresh, IoSearch } from 'react-icons/io5';
import Pagination from '../../components/Pagination2'
import { DebouncedInput } from '../../components/base/input';
import { MdOutlineVideoCameraFront } from 'react-icons/md';
import useMutation from 'swr/mutation'
import axios from 'axios';
import { getApi } from '../../components/lib/api';
import Player from '../../components/players'
import { MdOutlineResetTv } from "react-icons/md";
import { Base } from '../../api';
import { getConfig } from '../../config';
import { AiOutlineFilter } from 'react-icons/ai';
import { Resizable } from 're-resizable';
import { CiBoxList } from 'react-icons/ci';
import useSWRMutation from 'swr/mutation';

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
  const api = getApi(); // getApi uses getConfig() safely

  return api.put(url + id, data, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
  // return axios.put(baseUrl + url + arg)
}

const postRequest = (url, { arg }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.post(url, arg, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const Main = () => {
  const [firstFetching, setFirstFetching] = useState(false)
  const { isOpen, onClose, onOpen } = useDisclosure()
  const { isOpen: isOpenResult, onClose: onCloseResult, onOpen: onOpenResult } = useDisclosure()

  const [streamCheck, setStreamCheck] = useState(0)
  const [streamList, setStreamList] = useState([])
  const [mounted, setMounted] = useState(false)
  const [isStreaming, setStreaming] = useState(false)
  const [kind, setKind] = useState(false)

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
    number_camera: withDefault(NumberParam, 0),
    kind: withDefault(ArrayParam, [0, 1]),
    online: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [1, 0]),
    camera_type: withDefault(ArrayParam, ['sabet', 'mardomi']),
    leader_group_id: withDefault(StringParam, ''),
    status: withDefault(StringParam, ''),
    stream_selected: withDefault(StringParam, '')
  })


  const { data: dataCameraStream, isLoading, mutate } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&limit=3&page=${filters?.page}&kind=${filters?.kind}&is_streaming=${filters?.is_streaming}&leader_group_id=${filters?.leader_group_id}${filters?.status && `&status=${filters?.status}`}${filters?.online && `&online=${filters?.online}`}`, null, { revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false, refreshInterval: 2000 })

  const { data: dataCameraStream2, isLoading: isLoadingStream, mutate: mutateStream } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&kind=${filters?.kind}&is_streaming=${filters?.is_streaming}&leader_group_id=${filters?.leader_group_id}${filters?.status && `&status=${filters?.status}`}${filters?.online && `&online=${filters?.online}`}&limit=400`, null, { refreshInterval: false, revalidateOnFocus: false })

  const { data: dataGroup, isLoading: isLoadingGroup, mutate: mutateGroup } = useSWR(`/v2/stream/camera_groups?group_type=${filters?.kind?.length > 1 ? '' : filters?.kind == '1' ? 'mardomi' : 'sabet'}`)


  const { data: dataUpdate, isLoading: isLoadingUpdate, mutate: mutateUpdate } = useSWR('/v2/stream/update_hls', null, {
    refreshInterval: 0, refreshWhenHidden: false, revalidateOnMount: false, revalidateOnFocus: false, revalidateIfStale: false
  })


  const { trigger: triggerCameraUpdate } = useMutation('/v2/stream/', updateRequest, {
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

  const { trigger: triggerReset, isMutating: isMutatingReset } = useSWRMutation(`/v2/stream/reset_streams?stream_list_empty=false`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }
  })


  const [cameras, setCameras] = useState({})

  useEffect(() => {
    if (!isOpenModal) {
      setFilters({ stream_id: '' })
    }
  }, [isOpenModal])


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
    setFirstFetching(false)
  }, [filters?.page])


  // useEffect(() => {
  //   setFilters({ page: Math.ceil(filters?.number_camera / 3) || 1 })
  // }, [filters?.selected_camera])

  useEffect(() => {
    if (filters?.search) {
      setFilters({ selected_camera: dataCameraStream2?.data?.[0]?.id, page: 1 })
    }
  }, [filters?.search])

  useEffect(() => {
    // setFilters({ selected_camera: dataCameraStream?.data?.[0]?.id })

  }, [filters])

  const handleCLickRefresh = () => {
    mutateUpdate()
  }
  const handleClickResetStream = () => {
    triggerReset()
  }

  const location = useLocation();

  // useEffect(() => {
  //   setFilters({ selected_camera: dataCameraStream?.data?.[0]?.id, number_camera: 1 })
  // }, [dataCameraStream])



  useEffect(() => {
    setMounted(false)
    setStreaming(false)
    setKind(false)
  }, [location.pathname])

  useEffect(() => {
    const savedFilters = localStorage.getItem("camera_filters");
    if (savedFilters) {
      setFilters(JSON.parse(savedFilters));
    }
  }, [])

  useEffect(() => {
    if (filters) {
      localStorage.setItem("camera_filters", JSON.stringify(filters));
    }
  }, [filters]);

  return (
    <MainLayout>

      <Grid templateColumns='repeat(15, 1fr)' w={'100%'} h={'100vh'} alignItems={'start'} pl={'20px'} pt={'20px'} overflowY={'hidden'}>
        <VStack w={'100%'} as={GridItem} colSpan={15} alignItems={'end'}>

          <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} w={'100%'} height={'98vh'} overflowY={'hidden'} overflowX={'hidden'}>

            <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout dataGroup={dataGroup} mounted={mounted} setMounted={setMounted} setKind={setKind} kind={kind} setStreaming={setStreaming} isStreaming={isStreaming} proccess={true} manageHls={true} handleClickResetStream={handleClickResetStream} handleCLickRefresh={handleCLickRefresh} />} size='xl' />

            <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} pr={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'0px'} justifyContent={'start'} mt={window.innerWidth > 1600 ? '0px' : '0px'} height={'100%'} overflow={"hidden"} alignItems={"stretch"}>

              <HStack justifyContent={'space-between'} w={'100%'}>
                <HStack>
                  <Badge fontSize={'15px'} colorScheme="blue">{dataCameraStream?.data?.find?.((item) => (item?.id == filters?.selected_camera))?.name_1}</Badge >
                </HStack>
                <HStack>
                  {dataCameraStream2?.total && <HStack>
                    <Text fontWeight={'bold'} fontSize={'18px'}>تعداد کل دوربین ها:</Text>
                    <Text fontWeight={'bold'}>{dataCameraStream2?.total || ''}</Text>
                  </HStack>}
                  <Tooltip label='پاسخ فیلتر'>
                    <IconButton icon={<CiBoxList fontSize={'20px'} />} onClick={onOpenResult} backgroundColor={'#0F172A'} color={'white'} />
                  </Tooltip>
                  <Tooltip label='فیلتر'>
                    <IconButton icon={<AiOutlineFilter fontSize={'20px'} />} onClick={onOpenFilter} backgroundColor={'#0F172A'} color={'white'} />
                  </Tooltip>
                </HStack>

              </HStack>
              {/* <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} /> */}
              <Box w={"100%"} flex={"1"} overflowY={"auto"} overflowX={"hidden"}>
                <Tabs w={'100%'} variant='soft-rounded' colorScheme='blue'>
                  <TabList>
                  </TabList>

                  <TabPanels>
                    <TabPanel p={0}>

                      {
                        <VStack w={'100%'} justifyContent={'start'} height={'80%'}>
                          {/* <CameraCard type={'entezami'} item={dataCameraStream?.data?.[0]?.hls_url} mutate={mutate} /> */}
                          <HStack w={'100%'} justifyContent={'center'}>

                            <Resizable
                              defaultSize={{
                                width: window.innerWidth > 1600 ? '700px' : '70%',
                              }}
                              minWidth={320}
                              style={{
                                borderBottom: '3px double #CBD5E0',
                              }}

                              enable={{
                                top: true,
                                right: true,
                                bottom: true,
                                left: true,
                                topRight: true,
                                bottomRight: true,
                                bottomLeft: true,
                                topLeft: true,
                              }}
                            >
                              <Box overflow="hidden"
                                bg="white"
                                borderWidth="1px"
                                borderColor="gray.200"
                                borderRadius="15px"
                                boxShadow="sm"
                                w={'100%'}
                              >
                                <Player src={dataCameraStream?.data?.find?.((item) => (item?.id == filters?.selected_camera))?.hls_url} width='100%' main={true} />
                              </Box>
                            </Resizable>


                          </HStack>
                          {isLoading ? <Spinner /> : <Grid
                            templateColumns={['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)']}
                            gap={2}
                            px={2}
                            w="100%"

                          >
                            {
                              dataCameraStream?.data?.map((item, index) => (
                                <CameraCard type={'entezami'} item={item} mutate={mutate} setFilters={setFilters} filters={filters} />
                              ))
                            }
                          </Grid>}
                        </VStack>
                      }

                    </TabPanel>
                    {/* <TabPanel>

                    <HStack w={'100%'} justifyContent={'space-between'}>
                    
                    </HStack>
              
                  </TabPanel> */}
                  </TabPanels>
                </Tabs>
              </Box>

              <HStack w={'100%'} alignItems={'center'} justifyContent={'center'} mt={'10px'}>
                <Pagination
                  currentPage={filters?.page}
                  totalPages={Math.ceil(dataCameraStream?.total / 3)}
                  onPageChange={handleEntezamiPageChange}
                  totalCount={dataCameraStream?.total}
                />
              </HStack>
            </VStack>

          </HStack>

        </VStack>


      </Grid>
      <DrawerSetting onOpen={onOpen} onClose={onClose} isOpen={isOpen} setFilters={setFilters} filters={filters} handleClickResetStream={handleClickResetStream} handleCLickRefresh={handleCLickRefresh} />

      <Drawer onClose={onCloseResult} isOpen={isOpenResult} size={'md'} placement='left'>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerBody padding={'20px'}>
            <VStack w="100%" spacing={2} align="stretch" height={'100vh'}
              overflowY="auto" pb={'60px'}
            >
              <HStack>
                <InputGroup>
                  <Input
                    placeholder="جست و جو..."
                    onChange={e => setFilters({ search: e.target.value })}
                    bg="gray.50"
                    borderRadius="md"
                    _placeholder={{ color: 'gray.500' }}
                  />
                  <InputRightElement>
                    <IoSearch color="gray" />
                  </InputRightElement>
                </InputGroup>
              </HStack>
              <HStack w={'100%'} alignItems={'start'}>
                <Text fontWeight={'bold'} color={'gray'}>تعداد دوربین:</Text>
                <Text fontWeight={'bold'} color={'gray'}>{dataCameraStream2?.data?.length}</Text>
              </HStack>
              {/* Camera List */}
              {isLoadingStream ? <Spinner /> : <VStack align="stretch">
                {dataCameraStream2?.data?.map((item, index) => (
                  <Box
                    key={item?.id}
                    p={4}
                    borderRadius="md"
                    bg={filters?.camera_selected === item?.id ? 'blue.50' : 'white'}
                    borderWidth={1}
                    borderColor={filters?.camera_selected === item?.id ? 'blue.300' : 'gray.200'}
                    cursor="pointer"
                    _hover={{ bg: 'gray.50' }}
                    onClick={e => setFilters({ selected_camera: item?.id, number_camera: index + 1 })}
                  >
                    <HStack spacing={4}>
                      <Checkbox
                        isChecked={filters?.selected_camera == item?.id}
                        onChange={e => setFilters({ camera_selected: item?.id, number_camera: index + 1 })}
                        colorScheme="blue"
                      />
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="semibold" color="black">
                          {item?.name_1}
                        </Text>
                        <HStack spacing={2}>
                          <Icon as={MdOutlineVideoCameraFront} color="gray.600" />
                          <Text fontSize="sm" color="gray.600">
                            {item?.name_2}
                          </Text>
                        </HStack>
                      </VStack>
                    </HStack>
                  </Box>
                ))}
              </VStack>}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Modal isOpen={isOpenModal} onClose={onCloseModal}>
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>

            <Player1 src={`${getConfig()?.HLS_BASE_URL}${filters?.stream_id}.m3u8`} />
          </ModalBody>
        </ModalContent>
      </Modal>
    </MainLayout>
  )
}

export default Main
