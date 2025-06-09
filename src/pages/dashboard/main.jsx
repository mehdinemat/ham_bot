import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button, useDisclosure, Modal, ModalOverlay, ModalBody, ModalContent, Skeleton, Grid, GridItem, Card, Tabs, TabList, Tab, TabPanels, TabPanel, Input, InputGroup, InputRightElement, UnorderedList, Checkbox, useToast, Tooltip } from '@chakra-ui/react'
import CameraCard from '../../components/card/camera-card'
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import SubLayout from '../../components/ui/sub-layout';
import { ArrayParam, BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import React, { useState, useRef, useEffect } from 'react'
import useSWR from 'swr';
import MainLayout from '../../components/ui/main-layout';
import DrawerSetting from '../../components/DrawerSetting';
import Player1 from '../../components/players';
import Headerpages from '../../components/Headerpages';
import FilterDrawer from '../../components/FilterDrawer';
import { IoMenu, IoRefresh, IoSearch } from 'react-icons/io5';
import Pagination from '../../components/Pagination'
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
import GenderhijabChart from '../../components/chart/genderHijabChart'
import DateRangeFilter from '../../components/ui/DateRangeFilter'
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import DateObject from "react-date-object";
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

const Main = () => {

  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const today = new DateObject({ calendar: persian });
  const oneMinuteLater = today.add(2, "minutes");
  const weekAgo = new DateObject(today).subtract(1, "days"); // ← fixed this line

  const [fromDate, setFromDate] = useState(weekAgo);
  const [toDate, setToDate] = useState(oneMinuteLater);

  const [stopRequest, setStopRequest] = useState(false)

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
    number_camera: withDefault(NumberParam, 0),
    kind: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [0, 1]),
    camera_type: withDefault(ArrayParam, ['sabet', 'mardomi']),
    leader_group_id: withDefault(StringParam, ''),

  })

  const { data: dataCamera, isLoading: isLoadingCamera, error: errorCamera } = useSWR(`/v2/stream/camera_manager?kind=online`, {
    refreshInterval: 5000, onSuccess: (data) => {
      if (streamList?.length <= data?.phone?.length || streamCheck >= 5) {
        setStreamList(data?.phone)
        setStreamCheck(0)
      } else {
        setStreamCheck(streamCheck + 1)
      }
    }
  },)

  const { data: dataChart, isLoading: isLoadingChart, error: errorChart } = useSWR(
    `/v2/stream/stream_chart?stream_id=${filters?.selected_camera}&start_at=${dateRange?.from}&end_at=${dateRange?.to}`,
    {
      refreshInterval: stopRequest ? 0 : 4000, // Pause when stopRequest is true
      revalidateOnFocus: false, // Optional: disable revalidation on focus
    }
  );

  const { data: dataCameraStream, isLoading, mutate } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&limit=3&page=${filters?.page}&kind=${filters?.kind}&is_streaming=${filters?.is_streaming}&leader_group_id=${filters?.leader_group_id}`, null, { revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false })
  const { data: dataCameraStream2, isLoading: isLoadingStream, mutate: mutateStream } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&kind=${filters?.kind}&is_streaming=${filters?.is_streaming}&leader_group_id=${filters?.leader_group_id}`)
  const { data: dataGroup, isLoading: isLoadingGroup, mutate: mutateGroup } = useSWR(`/v2/stream/camera_groups?group_type=${filters?.kind?.length > 1 ? '' : filters?.kind == '1' ? 'mardomi' : 'sabet'}`)

  const { data: dataUpdate, isLoading: isLoadingUpdate, mutate: mutateUpdate } = useSWR('/v2/stream/update_hls', null, {
    refreshInterval: 0, refreshWhenHidden: false, revalidateOnMount: false, revalidateOnFocus: false, revalidateIfStale: false
  })
  const { data: dataReset, isLoading: isReset, mutate: mutateReset } = useSWR('/v2/stream/reset_hls', null, {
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

  const handleCLickRefresh = () => {
    mutateUpdate()
  }
  const handleClickResetStream = () => {
    mutateReset()
  }

  const handleDateChange = (range) => {
    console.log("Selected Gregorian Date Range:", range);
    setDateRange(range);

    // You can now filter data based on range.from and range.to
  };

  const selectedArray = filters.selected_camera
    ? filters.selected_camera.split(',').filter(Boolean)
    : [];
  const handleCheckboxChange = (id, checked) => {
    const current = filters.selected_camera
      ? filters.selected_camera.split(',').filter(Boolean)
      : [];

    let updated;

    if (checked) {
      if (!current.includes(id)) {
        updated = [...current, id];
      } else {
        updated = current; // no change
      }
    } else {
      updated = current.filter(camId => camId !== id);
    }

    setFilters({
      selected_camera: updated.join(','), // convert back to comma string
    });
  };


  return (
    <MainLayout>

      <Grid templateColumns='repeat(10, 1fr)' gap={6} w={'100%'} h={'100vh'} alignItems={'start'} pl={'20px'} pt={'20px'}>
        <HStack as={GridItem} colSpan={8} backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} w={'100%'} height={'100vh'} overflowY={'scroll'}>
          <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout dataGroup={dataGroup} />} />

          <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} justifyContent={'start'} mt={window.innerWidth > 1600 ? '0px' : '0px'} height={'100vh'}>
            {/* <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} /> */}
            <DateRangeFilter stopRequest={stopRequest} setStopRequest={setStopRequest} onDateChange={handleDateChange} setToDate={setToDate} toDate={toDate} setFromDate={setFromDate} fromDate={fromDate} weekAgo={weekAgo} today={today} />
            {dataChart && <GenderhijabChart data={dataChart} />}

          </VStack>
        </HStack>
        <Card as={GridItem} colSpan={2} h={'100vh'} w={'100%'} padding={'10px'} variant={'outline'} overflowY={'scroll'} >
          <HStack>
            <InputGroup >
              <Input placeholder='جست و جو...' as={DebouncedInput} color={'black'} onChange={e => setFilters({ search: e })} bg="gray.50"
                borderRadius="md"
                _placeholder={{ color: 'gray.500' }} />
              <InputRightElement>
                <IoSearch /></InputRightElement>
            </InputGroup>
            <IconButton icon={<AiOutlineFilter fontSize={'20px'} />} variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={onOpenFilter} />
          </HStack>
          <UnorderedList>

            {
              dataCameraStream2?.data?.map((item) => {
                const id = String(item?.id);
                const selected = filters.selected_camera?.split(',') || [];
                const isChecked = selected.includes(id);

                const handleCheckboxChange = (checked) => {
                  let updated;

                  if (checked) {
                    if (!selected.includes(id)) {
                      updated = [...selected, id];
                    } else {
                      updated = selected;
                    }
                  } else {
                    updated = selected.filter(camId => camId !== id);
                  }

                  setFilters({
                    selected_camera: updated.join(','),
                  });
                };

                return (
                  <HStack
                    key={id}
                    borderBottom="1px"
                    borderColor="gray.200"
                    py="10px"
                    w="100%"
                    cursor="pointer"
                    onClick={() => handleCheckboxChange(!isChecked)} // toggle when clicking anywhere on the list item
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}        // use `checked` instead of `isChecked`
                      onChange={(e) => {
                        e.stopPropagation();     // stop bubbling so HStack onClick doesn't fire twice
                        handleCheckboxChange(e.target.checked);
                      }}
                    />
                    <VStack w="100%" alignItems="start">
                      <HStack w="100%">
                        <Text color="black" textAlign="start">{item?.name_1}</Text>
                      </HStack>
                      <HStack>
                        <Text>{item?.name_2}</Text>
                        <MdOutlineVideoCameraFront color="black" />
                      </HStack>
                    </VStack>
                  </HStack>
                );
              })
            }

          </UnorderedList>

        </Card>
      </Grid>
      <DrawerSetting onOpen={onOpen} onClose={onClose} isOpen={isOpen} setFilters={setFilters} filters={filters} />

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
