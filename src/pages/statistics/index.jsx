import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button, useDisclosure, Modal, ModalOverlay, ModalBody, ModalContent, Skeleton, Grid, GridItem, Card, Tabs, TabList, Tab, TabPanels, TabPanel, Input, InputGroup, InputRightElement, UnorderedList, Checkbox, useToast, Tooltip, Stat, StatLabel, StatNumber, StatHelpText, useColorModeValue, Icon, Badge, Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, DrawerHeader, DrawerBody, ModalCloseButton, Spinner, Center } from '@chakra-ui/react'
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
import { IoBarChart, IoFilter, IoMenu, IoRefresh, IoSearch } from 'react-icons/io5';
import Pagination from '../../components/Pagination'
import { DebouncedInput } from '../../components/base/input';
import { MdOutlineHistoryToggleOff, MdOutlineVideoCameraFront } from 'react-icons/md';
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
import { FiUsers, FiUser, FiUserCheck, FiUserX } from 'react-icons/fi';
import {
  FaUsers,
  FaMale,
  FaFemale,
  FaUserShield,
  FaUserTimes,
  FaUserAltSlash, FaChartLine
} from 'react-icons/fa';
import StackedBarChart from '../../components/chart/StackedBarChart'
import LineChart from '../../components/chart/LineChart'
import { CiBoxList } from 'react-icons/ci';
import { PiPresentationChartLight } from 'react-icons/pi';
import NudityStats from '../../components/ui/NudityStats';

const config = {
  total: { icon: FaUsers, color: 'blue.500' },
  men: { icon: FaMale, color: 'cyan.500' },
  women: { icon: FaFemale, color: 'pink.400' },
  hijab: { icon: FaUserShield, color: 'green.500' },
  noHijab: { icon: FaUserTimes, color: 'red.500' },
  partial: { icon: FaUserAltSlash, color: 'orange.400' },
};

const bodyList = [
  { label: "عریانی بالا تنه و بازو", type: "upperBodyNudity" },
  { label: "پوشش بالا تنه و بازو", type: "upperBodyCoverage" },
  { label: "ناپیدا بالا تنه و بازو", type: "upperBodyHidden" },
  { label: "عریانی میان تنه و ساق", type: "midBodyNudity" },
  { label: "پوشش میان تنه و ساق", type: "midBodyCoverage" },
  { label: "ناپیدا میان تنه و ساق", type: "midBodyHidden" },
  { label: "عریانی پایین تنه و ساق", type: "lowerBodyNudity" },
  { label: "پوشش پایین تنه و ساق", type: "lowerBodyCoverage" },
  { label: "ناپیدا پایین تنه و ساق", type: "lowerBodyHidden" },
]

const roknAbadiBodyList = [
  { label: "عریانی سینه", type: "chestNudity" },
  { label: "نیمه عریانی سینه", type: "chestPartial" },
  { label: "پوشیدگی سینه", type: "chestCoverage" },

  { label: "عریانی دست آرنج", type: "handNudity" },
  { label: "نیمه عریانی دست آرنج", type: "handPartial" },
  { label: "پوشیدگی دست آرنج", type: "handCoverage" },

  { label: "عریانی دست بازو", type: "armNudity" },
  { label: "نیمه عریانی دست بازو", type: "armPartial" },
  { label: "پوشیدگی دست بازو", type: "armCoverage" },

  { label: "عریانی پا", type: "legNudity" },
  { label: "نیمه عریانی پا", type: "legPartial" },
  { label: "پوشیدگی پا", type: "legCoverage" },


  { label: "عریانی ران", type: "thighNudity" },
  { label: "نیمه عریانی ران", type: "thighPartial" },
  { label: "پوشیدگی ران", type: "thighCoverage" },


  { label: "عریانی شکم", type: "bellyNudity" },
  { label: "نیمه عریانی شکم", type: "bellyPartial" },
  { label: "پوشیدگی شکم", type: "bellyCoverage" },

  { label: "سنگشور کامل ران", type: "legNudity" },
  { label: "سنگشور ناقص ران", type: "legNudity" },
  { label: "غیر سنگشور ران", type: "legNudity" },

  { label: "سنگشور کامل ساق", type: "legNudity" },
  { label: "سنگشور ناقص ساق", type: "legNudity" },
  { label: "غیر سنگشور ساق", type: "legNudity" },
];

const Index = () => {

  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const today = new DateObject({ calendar: persian });
  const oneMinuteLater = today.add(2, "minutes");
  const weekAgo = new DateObject(today).subtract(1, "days"); // ← fixed this line

  const [fromDate, setFromDate] = useState(weekAgo);
  const [toDate, setToDate] = useState(oneMinuteLater);


  const [stopRequest, setStopRequest] = useState(false)

  const [mounted, setMounted] = useState('')
  const [streaming, setStreaming] = useState('')
  const [kind, setKind] = useState('')

  const [params, setParams] = useState(null)
  const [firstFetching, setFirstFetching] = useState(false)
  const { isOpen, onClose, onOpen } = useDisclosure()
  const { isOpen: isOpenResult, onClose: onCloseResult, onOpen: onOpenResult } = useDisclosure()

  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()
  const { isOpen: isOpenModal, onClose: onCloseModal, onOpen: onOpenModal } = useDisclosure()

  const { isOpen: isOpenRelative, onClose: onCloseRelative, onOpen: onOpenRelative } = useDisclosure()
  const { isOpen: isOpenRelativePercent, onClose: onCloseRelativePercent, onOpen: onOpenRelativePercent } = useDisclosure()

  const { isOpen: isOpenRelative2, onClose: onCloseRelative2, onOpen: onOpenRelative2 } = useDisclosure()
  const { isOpen: isOpenRelativePercent2, onClose: onCloseRelativePercent2, onOpen: onOpenRelativePercent2 } = useDisclosure()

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
    online: withDefault(ArrayParam, [0, 1]),
    camera_type: withDefault(ArrayParam, ['sabet', 'mardomi']),
    leader_group_id: withDefault(StringParam, ''),
    duration: withDefault(StringParam, '7200'),
    duration_rate: withDefault(StringParam, '7200'),
    histogram_number: withDefault(StringParam, '1')
  })

  useEffect(() => {
    const interval = setInterval(() => {
      const today = new DateObject({ calendar: persian });
      const weekAgo = new DateObject(today.add(2, "minutes")).subtract(1, "days"); // ← fixed this line
      setFromDate(weekAgo)
      setToDate(today);
    }, 60000); // 20000ms = 20 seconds

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, []);


  const { data: dataChart, isLoading: isLoadingChart, error: errorChart } = useSWR(
    `/v2/stream/stream_chart?start_at=${dateRange?.from}&end_at=${dateRange?.to}&stream_id=${filters?.selected_camera}&duration=${filters?.duration}`,
    {
      refreshInterval: stopRequest ? 0 : 4000, // Pause when stopRequest is true
      revalidateOnFocus: false, // Optional: disable revalidation on focus
    }
  );

  const { data: bodyStatsData, isLoading: isLoadingBodyStats } = useSWR(
    `/v2/stream/new_classifier_dashboard?classifier_type=nudity&start_at=${dateRange?.from}&end_at=${dateRange?.to}&stream_id=${filters?.selected_camera}`,
    {
      refreshInterval: stopRequest ? 0 : 4000, // Pause when stopRequest is true
      revalidateOnFocus: false, // Optional: disable revalidation on focus
    }
  );

  const { data: roknAbadiStatsData, isLoading: isLoadingRoknData } = useSWR(
    `/v2/stream/new_classifier_dashboard?classifier_type=rokn_abadi&start_at=${dateRange?.from}&end_at=${dateRange?.to}&stream_id=${filters?.selected_camera}`,
    {
      refreshInterval: stopRequest ? 0 : 4000, // Pause when stopRequest is true
      revalidateOnFocus: false, // Optional: disable revalidation on focus
    }
  );

  const { data: dataCameraStream, isLoading, mutate } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&limit=3&page=${filters?.page}&kind=${filters?.kind}&is_streaming=${filters?.is_streaming}&leader_group_id=${filters?.leader_group_id}`, null, { revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false })
  const { data: dataCameraStream2, isLoading: isLoadingStream, mutate: mutateStream } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&kind=${filters?.kind}&is_streaming=${filters?.is_streaming}&leader_group_id=${filters?.leader_group_id || ''}${filters?.online && `&online=${filters?.online}`}&limit=400`, null, {
    revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false, onSuccess: (data) => {
      setFilters({ selected_camera: data?.data?.map((it) => (it?.id)) })
    }
  })
  const { data: dataGroup, isLoading: isLoadingGroup, mutate: mutateGroup } = useSWR(`/v2/stream/camera_groups?group_type=${filters?.kind?.length > 1 ? '' : filters?.kind == '1' ? 'mardomi' : 'sabet'}`)

  const { data: dataDashboardDay, isLoading: isLoadingDashboardDay, mutate: mutateDashboardDay } = useSWR(`/v2/stream/stream_dashboard?period=day&dashboard_type=statistics&stream_id=${filters?.selected_camera}&duration=${filters?.duration_rate}`, { refreshInterval: 3000 })
  const { data: dataDashboardWeek, isLoading: isLoadingDashboardWeek, mutate: mutateDashboardWeek } = useSWR(`/v2/stream/stream_dashboard?period=week&dashboard_type=statistics&stream_id=${filters?.selected_camera}&duration=${filters?.duration_rate}`, { refreshInterval: 3000 })
  const { data: dataDashboardMonth, isLoading: isLoadingDashboardMonth, mutate: mutateDashboardMonth } = useSWR(`/v2/stream/stream_dashboard?period=month&dashboard_type=statistics&stream_id=${filters?.selected_camera}&duration=${filters?.duration_rate}`, { refreshInterval: 3000 })

  const { data: dataHourHistogram, isLoading: isLoadingHourHistogram, mutate: mutateHourHistogram } = useSWR(`/v2/stream/stream_dashboard?start_at=${dateRange?.from}&end_at=${dateRange?.to}&dashboard_type=hour_histogram_without_hijab&stream_id=${filters?.selected_camera}`)
  const { data: dataDateHistogram, isLoading: isLoadingDateHistogram, mutate: mutateDateHistogram } = useSWR(`/v2/stream/stream_dashboard?dashboard_type=date_histogram_status_hijab&stream_id=${filters?.selected_camera}&date_histogram_number=${filters?.histogram_number}&duration=${filters?.duration_rate}`)
  const { data: dataPercentHistogram, isLoading: isLoadingPercentHistogram, mutate: mutatePercentHistogram } = useSWR(`/v2/stream/stream_dashboard?dashboard_type=percent_date_histogram_status_hijab&stream_id=${filters?.selected_camera}&date_histogram_number=${filters?.histogram_number}&duration=${filters?.duration_rate}`)

  useEffect(() => {
    if (!isOpenModal) {
      setFilters({ stream_id: '' })
    }
  }, [isOpenModal])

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

  const handleDateChange = (range) => {
    setDateRange(range);

    // You can now filter data based on range.from and range.to
  };

  useEffect(() => {
    mutateHourHistogram()
  }, [mutateHourHistogram])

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
  const up_stream_per_minutes = dataChart?.up_stream_per_minutes;

  const total = dataChart?.total_unique_ids;
  const men = dataChart?.genders.find(g => g.gender === 'مرد')?.unique_id_count || 0;
  const womenData = dataChart?.genders.find(g => g.gender === 'زن');
  const women = womenData?.unique_id_count || 0;

  const hijabData = womenData?.hijab_class_distribution || {};
  const withHijab = hijabData['با حجاب'] || 0;
  const withoutHijab = hijabData['بی حجاب'] || 0;
  const partialHijab = hijabData['حجاب ناقص'] || 0;

  const percent = (num, base) => (((num / base) * 100) || 0).toFixed(1);

  function StatCard({ label, value, helpText, type = 'total', up_stream_per_minutes, isLoadingChart }) {
    const bg = useColorModeValue('gray.50', 'gray.800');
    const { icon, color } = config[type] || config.total;

    return (
      <Box
        p={5}
        border={'1px'}
        borderRadius="30px"
        borderColor={`${color.replace('.500', '.200')?.replace('.400', '.200')}`}
        bg={`${color.replace('.500', '.50')?.replace('.400', '.50')}`}
        textAlign="center"
        alignItems={'center'}
        minH="160px"
        display="flex"
        flexDirection="column"
        justifyContent="center"
        shadow={'md'}
        _hover={{
          shadow: 'xl',
          transform: 'scale(1.03)',
          transition: 'all 0.2s ease-in-out'
        }}
      >
        <Icon as={icon} w={6} h={6} mb={2} color={color} />

        <Stat>
          <StatLabel fontWeight="bold" fontSize="lg" color={color}>
            {label}
          </StatLabel>

          {up_stream_per_minutes != undefined ? <StatNumber fontSize="4xl" color="gray.900">
            {up_stream_per_minutes != 0 ? (value / up_stream_per_minutes).toFixed(2) : 0}
          </StatNumber> :
            <StatNumber fontSize="4xl" color="gray.900">
              {isLoadingChart ? <Spinner /> : value?.toLocaleString()}
            </StatNumber>

          }

          {helpText && (
            <StatHelpText fontSize="sm" color="gray.500" mt={1} fontWeight={'bold'}>
              {helpText}
            </StatHelpText>

          )}
        </Stat>
      </Box>
    );
  }

  const GrowthCard = ({ title, before, last, percent, onOpenRelativePercent, onOpenRelative, number, filters, setFilters }) => {
    const isPositive = parseFloat(percent) > 0;
    const badgeColor = !isPositive ? 'red' : 'green';
    const bg = useColorModeValue('gray.50', 'gray.700');

    return (
      <Card variant="outline" p={5} bg={bg} borderRadius="30px" shadow="md" border={'1px'} borderColor={'gray.300'} _hover={{ shadow: 'lg' }} >
        <VStack align="start" spacing={4}>
          <HStack w="100%" justifyContent="space-between">
            <Text fontWeight="bold" fontSize="md" textAlign={'start'}>
              {title}
            </Text>
            <HStack justifyContent={'end'}>
              <Tooltip label='نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص'>
                <IconButton colorScheme='teal' variant={'outline'} borderRadius={'12px'} icon={<FaChartLine />} onClick={e => {
                  setFilters({ histogram_number: number })
                  onOpenRelative()
                }} shadow={'md'} />
              </Tooltip>
              <Tooltip label='نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص'>
                <IconButton colorScheme='teal' variant={'outline'} borderRadius={'12px'} icon={<FaChartLine />} onClick={e => {
                  setFilters({ histogram_number: number })
                  onOpenRelativePercent()
                }
                } shadow={'md'} />
              </Tooltip>
            </HStack>
            {/* <Icon as={FaChartLine} color="teal.500" /> */}
          </HStack>

          <HStack w="100%" justifyContent="space-between">
            <Text color="gray.600">قبل</Text>
            <Text fontWeight="medium">{before ? before?.toLocaleString() : ''}</Text>
          </HStack>

          <HStack w="100%" justifyContent="space-between">
            <Text color="gray.600">فعلی</Text>
            <Text fontWeight="medium">{last ? last?.toLocaleString() : ''}</Text>
          </HStack>

          <HStack w="100%" justifyContent="space-between">
            <Text color="gray.600">درصد تغییر</Text>
            <Badge colorScheme={badgeColor} fontSize="md" borderRadius="8px" px={2} shadow={'sm'}>
              {percent ? percent?.toFixed(2) : 0}٪
            </Badge>
          </HStack>
        </VStack>
      </Card>
    );
  };


  return (
    <MainLayout>

      <Grid templateColumns='repeat(5, 1fr)' gap={6} w={'100%'} h={'100vh'} alignItems={'start'} pl={'20px'} >
        <HStack as={GridItem} colSpan={5} backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} w={'100%'} height={'100vh'} overflowY={'scroll'}>
          <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout dataGroup={dataGroup} setMounted={setMounted} setStreaming={setStreaming} setKind={setKind} />} />

          <VStack transition={'.5s'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'0px'} justifyContent={'start'} mt={window.innerWidth > 1600 ? '0px' : '0px'} height={'100vh'} alignItems={'start'}>

            {/* <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} /> */}
            <HStack w={'100%'} justifyContent={'start'} mb={'20px'}>
              <DateRangeFilter stopRequest={stopRequest} setStopRequest={setStopRequest} onDateChange={handleDateChange} setToDate={setToDate} toDate={toDate} setFromDate={setFromDate} fromDate={fromDate} weekAgo={weekAgo} today={today} Cameralength={filters?.selected_camera?.split(',')?.length} />
              <HStack justifyContent={'start'} >
                <Tooltip label='پاسخ فیلتر'>
                  <IconButton icon={<CiBoxList fontSize={'20px'} />} onClick={onOpenResult} backgroundColor={'#0F172A'} color={'white'} borderRadius={'12px'} shadow={'md'} />
                </Tooltip>
                <Tooltip label='فیلتر'>
                  <IconButton icon={<AiOutlineFilter fontSize={'20px'} />} onClick={onOpenFilter} backgroundColor={'#0F172A'} color={'white'} borderRadius={'12px'} shadow={'md'} />
                </Tooltip>

              </HStack>
            </HStack>
            {/* {dataChart && <GenderhijabChart data={dataChart} />} */}
            <Box
              w="100%"
              as={VStack}
              align="start"
              spacing={4}
              p={6}
              borderRadius={'30px'}
              borderWidth="1px"
              borderColor="gray.200"
              bg="white"
              mb={6}
            >
              <HStack alignItems={'center'} mb={'20px'} justifyContent={'space-between'} w={'100%'}>
                <Text fontSize="15px" fontWeight="bold" >
                  آمار براساس 24 ساعت گذشته
                </Text>
                <Icon as={PiPresentationChartLight} fontSize={'35px'} />
              </HStack>
              <SimpleGrid columns={[1, null, 3, 6]} spacing={5} w="100%">
                <StatCard label="کل افراد" value={total} type="total" isLoadingChart={isLoadingChart} />
                <StatCard label="تعداد مردان" value={men} helpText={`٪${percent(men, total)} از کل`} type="men" isLoadingChart={isLoadingChart} />
                <StatCard label="تعداد زنان" value={women} helpText={`٪${percent(women, total)} از کل`} type="women" isLoadingChart={isLoadingChart} />
                <StatCard label="با حجاب" value={withHijab} helpText={`٪${percent(withHijab, women)} از زنان`} type="hijab" isLoadingChart={isLoadingChart} />
                <StatCard label="بی حجاب" value={withoutHijab} helpText={`٪${percent(withoutHijab, women)} از زنان`} type="noHijab" isLoadingChart={isLoadingChart} />
                <StatCard label="حجاب ناقص" value={partialHijab} helpText={`٪${percent(partialHijab, women)} از زنان`} type="partial" isLoadingChart={isLoadingChart} />
              </SimpleGrid>
            </Box>
            <Box
              w="100%"
              as={VStack}
              align="start"
              spacing={4}
              p={6}
              borderRadius={'30px'}
              borderWidth="1px"
              borderColor="gray.200"
              bg="white"
              mb={6}
            >
              <HStack alignItems={'center'} mb={'20px'} justifyContent={'space-between'} w={'100%'}>
                <HStack w={'100%'} justifyContent={'start'} >
                  <Text fontSize={'15px'} fontWeight={'bold'} mb={'0px'}> نرخ براساس روشن بودن دوربین از </Text>
                  <HStack>
                    <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration == '7200' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration: '7200' })} borderRadius={'8px'} shadow={'sm'}>120دقیقه</Button>
                    <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration == '3600' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration: '3600' })} borderRadius={'8px'} shadow={'sm'}>60دقیقه</Button>
                    <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration == '1800' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration: '1800' })} borderRadius={'8px'} shadow={'sm'}>30دقیقه</Button>
                    <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration == '600' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration: '600' })} borderRadius={'8px'} shadow={'sm'}>10دقیقه</Button>
                    <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration == '60' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration: '60' })} borderRadius={'8px'} shadow={'sm'}>1دقیقه</Button>
                  </HStack>
                </HStack>
                <Icon as={PiPresentationChartLight} fontSize={'35px'} />
              </HStack>

              <SimpleGrid columns={[1, null, 3, 6]} spacing={5} w="100%">
                <StatCard label="کل افراد" value={total} type="total" up_stream_per_minutes={up_stream_per_minutes} isLoadingChart={isLoadingChart} />
                <StatCard label="تعداد مردان" value={men} helpText={`٪${percent(men, total)} از کل`} type="men" up_stream_per_minutes={up_stream_per_minutes} isLoadingChart={isLoadingChart} />
                <StatCard label="تعداد زنان" value={women} helpText={`٪${percent(women, total)} از کل`} type="women" up_stream_per_minutes={up_stream_per_minutes} isLoadingChart={isLoadingChart} />
                <StatCard label="با حجاب" value={withHijab} helpText={`٪${percent(withHijab, women)} از زنان`} type="hijab" up_stream_per_minutes={up_stream_per_minutes} isLoadingChart={isLoadingChart} />
                <StatCard label="بی حجاب" value={withoutHijab} helpText={`٪${percent(withoutHijab, women)} از زنان`} type="noHijab" up_stream_per_minutes={up_stream_per_minutes} isLoadingChart={isLoadingChart} />
                <StatCard label="حجاب ناقص" value={partialHijab} helpText={`٪${percent(partialHijab, women)} از زنان`} type="partial" up_stream_per_minutes={up_stream_per_minutes} isLoadingChart={isLoadingChart} />
              </SimpleGrid>
            </Box >
            <Box
              w="100%"
              as={VStack}
              align="start"
              spacing={4}
              p={6}
              borderRadius={'30px'}
              borderWidth="1px"
              borderColor="gray.200"
              bg="white"
              mb={6}
            >
              <HStack w={'100%'} justifyContent={'start'} mb={'0px'}>
                <HStack w={'100%'} justifyContent={'space-between'} mb={'10px'} >
                  <Text fontSize={'15px'} fontWeight={'bold'} mb={'0px'} w={'300px'} textAlign={'start'}>
                    تاریخچه بی حجابی
                  </Text>
                  <Icon as={MdOutlineHistoryToggleOff} fontSize={'35px'} />
                </HStack>
                {/* <HStack w={'100%'} justifyContent={'end'}>
                  <Tooltip label='نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص'>
                    <IconButton bgColor="#0F172A" icon={<FaChartLine />} color={'white'} onClick={e => onOpenRelative()} />
                  </Tooltip>
                  <Tooltip label='نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص'>
                    <IconButton bgColor="#0F172A" icon={<FaChartLine />} color={'white'} onClick={e => onOpenRelativePercent()} />
                  </Tooltip>
                </HStack> */}
              </HStack>
              <SimpleGrid columns={[1, null, 3]} spacing={6} w="100%" dir="rtl">
                <GrowthCard
                  title="بی حجابی نسبت به 24 ساعت گذشته"
                  before={dataDashboardDay?.before}
                  last={dataDashboardDay?.last}
                  percent={dataDashboardDay?.percent}
                  onOpenRelative={onOpenRelative}
                  onOpenRelativePercent={onOpenRelativePercent}
                  setFilters={setFilters}
                  filters={filters}
                  number={1}
                />
                <GrowthCard
                  title="بی حجابی نسبت به هفت روز گذشته"
                  before={dataDashboardWeek?.before}
                  last={dataDashboardWeek?.last}
                  percent={dataDashboardWeek?.percent}
                  onOpenRelative={onOpenRelative}
                  onOpenRelativePercent={onOpenRelativePercent}
                  setFilters={setFilters}
                  filters={filters}
                  number={7}
                />
                <GrowthCard
                  title="بی حجابی نسبت به سی روز گذشته"
                  before={dataDashboardMonth?.before}
                  last={dataDashboardMonth?.last}
                  percent={dataDashboardMonth?.percent}
                  onOpenRelative={onOpenRelative}
                  onOpenRelativePercent={onOpenRelativePercent}
                  setFilters={setFilters}
                  filters={filters}
                  number={30}
                />
              </SimpleGrid>

              <Box w={'100%'} as={VStack} justifyContent={'start'} alignItems={'start'} mt={'20px'}>
                <HStack w={'100%'} justifyContent={'space-between'} mb={'10px'}>
                  <HStack>
                    <Text fontSize={'15px'} fontWeight={'bold'} mb={'0px'} w={'fit-content'} textAlign={'start'}>
                      تاریخچه نرخ براساس روشن بودن دوربین از
                    </Text>
                    <HStack>
                      <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration_rate == '7200' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration_rate: '7200' })} borderRadius={'8px'} shadow={'sm'}>120دقیقه</Button>
                      <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration_rate == '3600' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration_rate: '3600' })} borderRadius={'8px'} shadow={'sm'}>60دقیقه</Button>
                      <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration_rate == '1800' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration_rate: '1800' })} borderRadius={'8px'} shadow={'sm'}>30دقیقه</Button>
                      <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration_rate == '600' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration_rate: '600' })} borderRadius={'8px'} shadow={'sm'}>10دقیقه</Button>
                      <Button fontSize={'xs'} size={'xs'} colorScheme='teal' variant={filters?.duration_rate == '60' ? 'solid' : 'outline'} border={'1px'} onClick={e => setFilters({ duration_rate: '60' })} borderRadius={'8px'} shadow={'sm'}>1دقیقه</Button>
                    </HStack>
                  </HStack>
                  {/* <HStack w={'fit-content'} justifyContent={'end'}>
                    <Tooltip label='نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص'>
                      <IconButton bgColor="#0F172A" color={'white'} icon={<FaChartLine />} onClick={e => onOpenRelative2()} />
                    </Tooltip>
                    <Tooltip label='نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص'>
                      <IconButton bgColor="#0F172A" color={'white'} icon={<FaChartLine />} onClick={e => onOpenRelativePercent2()} />
                    </Tooltip>
                  </HStack> */}
                </HStack>
                <SimpleGrid columns={[1, null, 3]} spacing={6} w="100%" dir="rtl">
                  <GrowthCard
                    title="بی حجابی نسبت به 24 ساعت گذشته"
                    before={dataDashboardDay?.before / dataDashboardDay?.before_up_stream_per_minutes}
                    last={dataDashboardDay?.last / dataDashboardDay?.last_up_stream_per_minutes}
                    percent={(dataDashboardDay?.last / dataDashboardDay?.last_up_stream_per_minutes) - (dataDashboardDay?.before / dataDashboardDay?.before_up_stream_per_minutes) / (dataDashboardDay?.before / dataDashboardDay?.before_up_stream_per_minutes)}
                    onOpenRelative={onOpenRelative2}
                    onOpenRelativePercent={onOpenRelativePercent2}
                    setFilters={setFilters}
                    filters={filters}
                    number={1}
                  />
                  <GrowthCard
                    title="بی حجابی نسبت به هفت روز گذشته"
                    before={dataDashboardWeek?.before / dataDashboardWeek?.before_up_stream_per_minutes}
                    last={dataDashboardWeek?.last / dataDashboardWeek?.last_up_stream_per_minutes}
                    percent={(dataDashboardWeek?.last / dataDashboardWeek?.last_up_stream_per_minutes) - (dataDashboardWeek?.before / dataDashboardWeek?.before_up_stream_per_minutes) / (dataDashboardWeek?.before / dataDashboardWeek?.before_up_stream_per_minutes)}
                    onOpenRelative={onOpenRelative2}
                    onOpenRelativePercent={onOpenRelativePercent2}
                    setFilters={setFilters}
                    filters={filters}
                    number={7}
                  />
                  <GrowthCard
                    title="بی حجابی نسبت به سی روز گذشته"
                    before={dataDashboardMonth?.before / dataDashboardMonth?.before_up_stream_per_minutes}
                    last={dataDashboardMonth?.last / dataDashboardMonth?.last_up_stream_per_minutes}
                    percent={(dataDashboardMonth?.last / dataDashboardMonth?.last_up_stream_per_minutes) - (dataDashboardMonth?.before / dataDashboardMonth?.before_up_stream_per_minutes) / (dataDashboardMonth?.before / dataDashboardMonth?.before_up_stream_per_minutes)}
                    onOpenRelative={onOpenRelative2}
                    onOpenRelativePercent={onOpenRelativePercent2}
                    setFilters={setFilters}
                    filters={filters}
                    number={30}
                  />
                </SimpleGrid>
              </Box>

              {/* <Text fontSize={'20px'} fontWeight={'bold'} mb={'10px'} w={'400px'} mt={'20px'} textAlign={'start'}>تاریخچه نرخ براساس روشن بودن دوربین
              </Text>
              <Card w={'100%'} height={'700px'} bg={'gray.50'}>
                <HStack>
                  <Text></Text>
                </HStack>
                {dataChart && <GenderhijabChart data={dataChart} />}
              </Card> */}




              {isLoadingHourHistogram ? <Spinner /> : <Card shadow={'md'} w={'100%'} height={'700px'} bg={'gray.50'} boxShadow={'none'} borderRadius={'30px'} border={'1px'} borderColor={'gray.300'}>
                {dataHourHistogram && (
                  <StackedBarChart rawData={dataHourHistogram} loading={isLoadingHourHistogram} />
                )}
              </Card>}
            </Box>

            <NudityStats bodyList={bodyList} statsData={bodyStatsData} isLoading={isLoadingBodyStats} title={"آمار برهنگی"} isNudity />
            <NudityStats bodyList={roknAbadiBodyList} statsData={roknAbadiStatsData} isLoading={isLoadingRoknData} title={"آمار برهنگی (رکن آبادی)"} />

            {/* <Card w={'100%'} height={'700px'} bg={'gray.50'}>
              {dataDateHistogram && (
                <LineChart rawData={dataDateHistogram} title={'نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص'} />
              )}
            </Card>
            <Card w={'100%'} height={'700px'} bg={'gray.50'}>
              {dataPercentHistogram && (
                <LineChart rawData={dataPercentHistogram} title={'نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص'} />
              )}
            </Card> */}
          </VStack >
        </HStack >

        <Drawer
          isOpen={isOpenResult}
          placement='left'
          onClose={onCloseResult}
          size={'md'}
        >
          <DrawerOverlay />
          <DrawerContent>

            <DrawerBody padding={'0px'} mt={'10px'}>
              <VStack as={GridItem} colSpan={1} h={'100vh'} w={'100%'} variant={'outline'} overflowY={'scroll'} padding={'20px'}>
                <HStack mb={'5px'} w={'100%'}>
                  <InputGroup >
                    <Input placeholder='جست و جو...' as={DebouncedInput} color={'black'} onChange={e => setFilters({ search: e })} bg="gray.50"
                      borderRadius="md"
                      _placeholder={{ color: 'gray.500' }} />
                    <InputRightElement>
                      <IoSearch /></InputRightElement>
                  </InputGroup>

                </HStack>
                {isLoadingStream ? <Center><Spinner /></Center> : <UnorderedList border={'1px'} borderColor={'gray.200'} borderRadius={'10px'} padding={'10px'} w={'100%'} mr={'0px'}>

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

                </UnorderedList>}

              </VStack>
            </DrawerBody>

          </DrawerContent>
        </Drawer>



      </Grid >
      {/* <DrawerSetting onOpen={onOpen} onClose={onClose} isOpen={isOpen} setFilters={setFilters} filters={filters} /> */}

      <Modal isOpen={isOpenRelative} onClose={onCloseRelative} size={'4xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingDateHistogram ? <Center><Spinner /></Center> : <Box w={'100%'} height={'700px'} >
              {dataDateHistogram && (
                <LineChart rawData={dataDateHistogram} title={'نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص'} />
              )}
            </Box>}
          </ModalBody>

          {/* <ModalFooter>
            <Button colorScheme='blue' mr={3} onClick={onCloseRelative}>
              Close
            </Button>
            <Button variant='ghost'>Secondary Action</Button>
          </ModalFooter> */}
        </ModalContent>
      </Modal>
      <Modal isOpen={isOpenRelativePercent} onClose={onCloseRelativePercent} size={'4xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingPercentHistogram ? <Center><Spinner /></Center> : <Box w={'100%'} height={'700px'} >
              {dataPercentHistogram && (
                <LineChart rawData={dataPercentHistogram} title={'نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص'} />
              )}
            </Box>}
          </ModalBody>

          {/* <ModalFooter>
            <Button colorScheme='blue' mr={3} onClick={onCloseRelative}>
              Close
            </Button>
            <Button variant='ghost'>Secondary Action</Button>
          </ModalFooter> */}
        </ModalContent>
      </Modal>


      <Modal isOpen={isOpenRelative2} onClose={onCloseRelative2} size={'4xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingDateHistogram ? <Center><Spinner /></Center> : <Box w={'100%'} height={'700px'} >
              {dataDateHistogram && (
                <LineChart rawData={dataDateHistogram} title={'نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص'} devide={true} />
              )}
            </Box>}
          </ModalBody>

          {/* <ModalFooter>
            <Button colorScheme='blue' mr={3} onClick={onCloseRelative}>
              Close
            </Button>
            <Button variant='ghost'>Secondary Action</Button>
          </ModalFooter> */}
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenRelativePercent2} onClose={onCloseRelativePercent2} size={'4xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingPercentHistogram ? <Center><Spinner /></Center> : <Box w={'100%'} height={'700px'} >
              {dataPercentHistogram && (
                <LineChart rawData={dataPercentHistogram} title={'نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص'} devide={true} />
              )}
            </Box>}
          </ModalBody>

          {/* <ModalFooter>
            <Button colorScheme='blue' mr={3} onClick={onCloseRelative}>
              Close
            </Button>
            <Button variant='ghost'>Secondary Action</Button>
          </ModalFooter> */}
        </ModalContent>
      </Modal>

      < Modal isOpen={isOpenModal} onClose={onCloseModal} >
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>

            <Player1 src={`${getConfig()?.HLS_BASE_URL}${filters?.stream_id}.m3u8`} />
          </ModalBody>
        </ModalContent>
      </Modal >
    </MainLayout >
  )
}

export default Index
