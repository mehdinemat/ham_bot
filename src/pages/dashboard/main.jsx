import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button, useDisclosure, Modal, ModalOverlay, ModalBody, ModalContent, Skeleton, Grid, GridItem, Card, Tabs, TabList, Tab, TabPanels, TabPanel, Input, InputGroup, InputRightElement, UnorderedList, Checkbox, useToast, Tooltip, Stat, StatLabel, StatNumber, StatHelpText, useColorModeValue, Icon, Badge, ModalHeader, ModalCloseButton, ModalFooter, Spinner, Center, Image } from '@chakra-ui/react'
import SubLayout from '../../components/ui/sub-layout';
import { ArrayParam, BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import React, { useState, useRef, useEffect, useMemo } from 'react'
import useSWR from 'swr';
import MainLayout from '../../components/ui/main-layout';
import DrawerSetting from '../../components/DrawerSetting';
import Player1 from '../../components/players';
import Headerpages from '../../components/Headerpages';
import FilterDrawer from '../../components/FilterDrawer';
import { getConfig } from '../../config';
import DateRangeFilter from '../../components/ui/DateRangeFilter'
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import DateObject from "react-date-object";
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
import Statistics from '../statistics/index'
import { IoBarChart, IoHandRightOutline } from 'react-icons/io5';
import { PiPresentationChartLight } from "react-icons/pi";
import { MdOutlineHistoryToggleOff } from "react-icons/md";
import CountUp from 'react-countup';

import {
  Shoulder1,
  Shoulder2,
  Shoulder3,
  Belly1,
  Belly2,
  Belly3,
  Leg1,
  Leg2,
  Leg3,
  Neck1,
  Neck2,
  Neck3,
} from '../../assets/icons/local-icons';

const config = {
  total: { icon: FaUsers, color: 'blue.500' },
  men: { icon: FaMale, color: 'cyan.500' },
  women: { icon: FaFemale, color: 'pink.400' },
  hijab: { icon: FaUserShield, color: 'green.500' },
  noHijab: { icon: FaUserTimes, color: 'red.500' },
  partial: { icon: FaUserAltSlash, color: 'orange.400' },

  upperBodyNudity: { icon: Shoulder1, color: 'purple.500' },
  upperBodyCoverage: { icon: Shoulder2, color: 'teal.500' },
  upperBodyHidden: { icon: Shoulder3, color: 'blue.500' },

  midBodyNudity: { icon: Belly1, color: 'yellow.500' },
  midBodyCoverage: { icon: Belly2, color: 'cyan.500' },
  midBodyHidden: { icon: Belly3, color: 'pink.500' },

  lowerBodyNudity: { icon: Leg1, color: 'gray.500' },
  lowerBodyCoverage: { icon: Leg2, color: 'green.500' },
  lowerBodyHidden: { icon: Leg3, color: 'red.500' },

  chestNudity: { icon: Neck1, color: 'purple.500' },
  chestPartial: { icon: Neck2, color: 'teal.500' },
  chestCoverage: { icon: Neck3, color: 'blue.500' },

  handNudity: { icon: IoHandRightOutline, color: 'red.500' },
  handPartial: { icon: IoHandRightOutline, color: 'orange.500' },
  handCoverage: { icon: IoHandRightOutline, color: 'green.500' },

  legNudity: { icon: Leg1, color: 'gray.500' },
  legPartial: { icon: Leg2, color: 'green.500' },
  legCoverage: { icon: Leg3, color: 'red.500' },

  bellyNudity: { icon: Belly1, color: 'yellow.500' },
  bellyPartial: { icon: Belly2, color: 'cyan.500' },
  bellyCoverage: { icon: Belly3, color: 'pink.500' },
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
  { label: "عریانی گردن و سینه", type: "chestNudity" },
  { label: "نیمه عریانی گردن و سینه", type: "chestPartial" },
  { label: "پوشیدگی گردن و سینه", type: "chestCoverage" },

  { label: "عریانی دست", type: "handNudity" },
  { label: "نیمه عریانی دست", type: "handPartial" },
  { label: "پوشیدگی دست", type: "handCoverage" },

  { label: "عریانی پا", type: "legNudity" },
  { label: "نیمه عریانی پا", type: "legPartial" },
  { label: "پوشیدگی پا", type: "legCoverage" },

  { label: "عریانی شکم", type: "bellyNudity" },
  { label: "نیمه عریانی شکم", type: "bellyPartial" },
  { label: "پوشیدگی شکم", type: "bellyCoverage" },
];

const Main = () => {

  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const today = new DateObject({ calendar: persian });
  const oneMinuteLater = today.add(2, "minutes");
  const weekAgo = new DateObject(today).subtract(1, "days"); // ← fixed this line

  const [fromDate, setFromDate] = useState(weekAgo);
  const [toDate, setToDate] = useState(oneMinuteLater);

  const [stopRequest, setStopRequest] = useState(false)

  const [firstFetching, setFirstFetching] = useState(false)
  const { isOpen, onClose, onOpen } = useDisclosure()
  const { isOpen: isOpenRelative, onClose: onCloseRelative, onOpen: onOpenRelative } = useDisclosure()
  const { isOpen: isOpenRelative2, onClose: onCloseRelative2, onOpen: onOpenRelative2 } = useDisclosure()
  const { isOpen: isOpenRelativePercent, onClose: onCloseRelativePercent, onOpen: onOpenRelativePercent } = useDisclosure()
  const { isOpen: isOpenRelativePercent2, onClose: onCloseRelativePercent2, onOpen: onOpenRelativePercent2 } = useDisclosure()

  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()
  const { isOpen: isOpenModal, onClose: onCloseModal, onOpen: onOpenModal } = useDisclosure()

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
    histogram_number: withDefault(StringParam, '1ّ')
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
    `/v2/stream/stream_chart?start_at=${dateRange?.from}&end_at=${dateRange?.to}&duration=${filters?.duration}`,
    {
      refreshInterval: stopRequest ? 0 : 4000, // Pause when stopRequest is true
      revalidateOnFocus: false, // Optional: disable revalidation on focus
    }
  );

  const { data: bodyStatsData, isLoading: isLoadingBodyStats } = useSWR(
    `/v2/stream/new_classifier_dashboard?classifier_type=nudity&start_at=${dateRange?.from}&end_at=${dateRange?.to}`,
    {
      refreshInterval: stopRequest ? 0 : 4000, // Pause when stopRequest is true
      revalidateOnFocus: false, // Optional: disable revalidation on focus
    }
  );

  const { data: roknAbadiStatsData, isLoading: isLoadingRoknData } = useSWR(
    `/v2/stream/new_classifier_dashboard?classifier_type=rokn_abadi&start_at=${dateRange?.from}&end_at=${dateRange?.to}`,
    {
      refreshInterval: stopRequest ? 0 : 4000, // Pause when stopRequest is true
      revalidateOnFocus: false, // Optional: disable revalidation on focus
    }
  );

  const { data: dataCameraStream, isLoading, mutate } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&limit=3&page=${filters?.page}&kind=${filters?.kind}&is_streaming=${filters?.is_streaming}&leader_group_id=${filters?.leader_group_id}`, null, { revalidateIfStale: false, revalidateOnFocus: false, revalidateOnReconnect: false })
  const { data: dataCameraStream2, isLoading: isLoadingStream, mutate: mutateStream } = useSWR(`/v2/stream/?status=true&search_param=${filters?.search || ''}&kind=${filters?.kind}&is_streaming=${filters?.is_streaming}&leader_group_id=${filters?.leader_group_id}`)
  const { data: dataGroup, isLoading: isLoadingGroup, mutate: mutateGroup } = useSWR(`/v2/stream/camera_groups?group_type=${filters?.kind?.length > 1 ? '' : filters?.kind == '1' ? 'mardomi' : 'sabet'}`)

  const { data: dataDashboardDay, isLoading: isLoadingDashboardDay, mutate: mutateDashboardDay } = useSWR(`/v2/stream/stream_dashboard?period=day&dashboard_type=statistics&duration=${filters?.duration_rate}`, { refreshInterval: 3000 })
  const { data: dataDashboardWeek, isLoading: isLoadingDashboardWeek, mutate: mutateDashboardWeek } = useSWR(`/v2/stream/stream_dashboard?period=week&dashboard_type=statistics&duration=${filters?.duration_rate}`, { refreshInterval: 3000 })
  const { data: dataDashboardMonth, isLoading: isLoadingDashboardMonth, mutate: mutateDashboardMonth } = useSWR(`/v2/stream/stream_dashboard?period=month&dashboard_type=statistics&duration=${filters?.duration_rate}`, { refreshInterval: 3000 })

  const { data: dataHourHistogram, isLoading: isLoadingHourHistogram, mutate: mutateHourHistogram } = useSWR('/v2/stream/stream_dashboard?dashboard_type=hour_histogram_without_hijab')
  const { data: dataDateHistogram, isLoading: isLoadingDateHistogram, mutate: mutateDateHistogram } = useSWR(`/v2/stream/stream_dashboard?dashboard_type=date_histogram_status_hijab&date_histogram_number=${filters?.histogram_number}&duration=${filters?.duration_rate}`)
  const { data: dataPercentHistogram, isLoading: isLoadingPercentHistogram, mutate: mutatePercentHistogram } = useSWR(`/v2/stream/stream_dashboard?dashboard_type=percent_date_histogram_status_hijab&date_histogram_number=${filters?.histogram_number}&duration=${filters?.duration_rate}`)

  const [cameras, setCameras] = useState({})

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

  useEffect(() => {
    mutateHourHistogram()
  }, [mutateHourHistogram])

  useEffect(() => {
    if (filters) {
      localStorage.setItem("camera_filters", JSON.stringify(filters));
    }
  }, [filters]);


  const handleDateChange = (range) => {
    console.log(range)
    setDateRange(range);
  };

  const total = dataChart?.total_unique_ids;
  const up_stream_per_minutes = dataChart?.up_stream_per_minutes;
  const men = dataChart?.genders.find(g => g.gender === 'مرد')?.unique_id_count || 0;
  const womenData = dataChart?.genders.find(g => g.gender === 'زن');
  const women = womenData?.unique_id_count || 0;

  const hijabData = womenData?.hijab_class_distribution || {};
  const withHijab = hijabData['با حجاب'] || 0;
  const withoutHijab = hijabData['بی حجاب'] || 0;
  const partialHijab = hijabData['حجاب ناقص'] || 0;

  const percent = (num, base) => (((num / base) * 100) || 0).toFixed(1);

  let groupedBody = [];
  for (let i = 0; i < bodyList.length; i += 3) {
    groupedBody.push(bodyList.slice(i, i + 3));
  }

  const groupTotals = useMemo(() => {
    return groupedBody.map(group =>
      group.reduce((sum, item) => {
        return sum + bodyStatsData?.[item.label];
      }, 0)
    );
  }, [bodyStatsData, groupedBody]);

  let roknAbadigroupedBody = [];
  for (let i = 0; i < roknAbadiBodyList.length; i += 3) {
    roknAbadigroupedBody.push(roknAbadiBodyList.slice(i, i + 3));
  }

  const roknAbadigroupTotals = useMemo(() => {
    return roknAbadigroupedBody.map(group =>
      group.reduce((sum, item) => {
        return sum + roknAbadiStatsData?.[item.label];
      }, 0)
    );
  }, [roknAbadiStatsData, roknAbadigroupedBody]);

  function StatCard({ label, value, helpText, type = 'total', up_stream_per_minutes, isLoadingChart }) {
    const bg = useColorModeValue('gray.50', 'gray.800');
    const { icon, color } = config[type] || config.total;

    const isString = typeof icon === "string";

    return (
      <Box
        p={5}
        borderRadius="30px"
        border={'1px'}
        borderColor={`${color.replace('.500', '.200')?.replace('.400', '.200')}`}
        bg={`${color.replace('.500', '.50')?.replace('.400', '.50')}`}
        textAlign="center"
        alignItems={'center'}
        minH="160px"
        display="flex"
        flexDirection="column"
        justifyContent="center"
        backdropFilter="blur(132px)"
        shadow={'md'}
        _hover={{
          shadow: 'xl',
          transform: 'scale(1.03)',
          transition: 'all 0.2s ease-in-out'
        }}
      >

        {isString ? (
          <Image src={icon} alt={label} w={10} h={10} mb={2} />
        ) : (
          <Icon as={icon} w={6} h={6} mb={2} color={color} />
        )}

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
            <StatHelpText fontSize="sm" color="gray.500" fontWeight={'bold'} mt={1}>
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
      <Card variant="outline" p={5} bg={bg} borderRadius="30px" border={'1px'} borderColor={'gray.300'} _hover={{ shadow: 'lg' }} shadow={'md'}>
        <VStack align="start" spacing={4}>
          <HStack w="100%" justifyContent="space-between">
            <Text fontWeight="bold" fontSize="md" w={'fit-content'} textAlign={'start'}>
              {title}
            </Text>
            <HStack justifyContent={'end'}>
              <Tooltip label='نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص'>
                <IconButton icon={<FaChartLine />} borderRadius={'12px'} colorScheme='teal' variant={'outline'} onClick={e => {
                  setFilters({ histogram_number: number })
                  onOpenRelative()
                }} shadow={'md'} />
              </Tooltip>
              <Tooltip label='نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص'>
                <IconButton icon={<FaChartLine />} colorScheme='teal' variant={'outline'} borderRadius={'12px'} onClick={e => {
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
            <Text fontWeight="medium">{before?.toLocaleString()}</Text>
          </HStack>

          <HStack w="100%" justifyContent="space-between">
            <Text color="gray.600">فعلی</Text>
            <Text fontWeight="medium">{last?.toLocaleString()}</Text>
          </HStack>

          <HStack w="100%" justifyContent="space-between">
            <Text color="gray.600">درصد تغییر</Text>
            <Badge colorScheme={badgeColor} fontSize="md" borderRadius="md" px={2} shadow={'sm'}>
              {percent?.toFixed(2)}٪
            </Badge>
          </HStack>
        </VStack>
      </Card>
    );
  };


  return (
    <MainLayout>

      <Tabs marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} isLazy>
        <TabList>
          <Tab>داشبورد کلی</Tab>
          <Tab>آمار و ارقام</Tab>
        </TabList>

        <TabPanels>
          <TabPanel p={0}>
            <Grid templateColumns='repeat(1, 1fr)' gap={6} w={'100%'} h={'100vh'} alignItems={'start'} pl={'20px'} >
              <HStack as={GridItem} colSpan={1} backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} w={'100%'} height={'100vh'} overflowY={'scroll'} >
                <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout dataGroup={dataGroup} />} />

                <VStack transition={'.5s'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'0px'} justifyContent={'start'} mt={window.innerWidth > 1600 ? '0px' : '0px'} height={'100vh'} alignItems={'start'} >
                  <HStack w={'100%'} justifyContent={'start'} mb={'20px'}>
                    {/* <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} /> */}
                    <DateRangeFilter stopRequest={stopRequest} setStopRequest={setStopRequest} onDateChange={handleDateChange} setToDate={setToDate} toDate={toDate} setFromDate={setFromDate} fromDate={fromDate} weekAgo={weekAgo} today={today} Cameralength={dataCameraStream2?.data?.length} />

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

                    <SimpleGrid columns={[1, 2, 3, 6]} spacing={5} w="100%">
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
                        <Text fontSize={'15px'} fontWeight={'bold'} > نرخ براساس روشن بودن دوربین از </Text>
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
                    <HStack w={'100%'} justifyContent={'space-between'} mb={'10px'} >
                      <Text fontSize={'15px'} fontWeight={'bold'} mb={'0px'} w={'300px'} textAlign={'start'}>
                        تاریخچه بی حجابی
                      </Text>
                      <Icon as={MdOutlineHistoryToggleOff} fontSize={'35px'} />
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
                      <HStack w={'100%'} justifyContent={'space-between'} mb={'0px'}>
                        <HStack mb={'10px'}>
                          <Text fontSize={'15px'} fontWeight={'bold'} w={'fit-content'} textAlign={'start'}>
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

                    {isLoadingHourHistogram ? <Spinner /> : <Card w={'100%'} height={'700px'} boxShadow={'none'} border={'1px'} borderColor={'gray.300'} borderRadius={'30px'} bg={'gray.50'} mt={'10px'} shadow={'md'}>
                      {dataHourHistogram && (
                        <StackedBarChart rawData={dataHourHistogram} loading={isLoadingHourHistogram} />
                      )}
                    </Card>}
                  </Box>

                  <Box
                    w="100%"
                    as={VStack}
                    align="start"
                    spacing={8}
                    p={6}
                    borderRadius={'30px'}
                    borderWidth="1px"
                    borderColor="gray.200"
                    bg="white"
                    mb={6}
                  >
                    <HStack alignItems={'center'} mb={'20px'} justifyContent={'space-between'} w={'100%'}>
                      <Text fontSize="15px" fontWeight="bold">
                        آمار برهنگی (تعداد کل: {groupTotals?.[0]})
                      </Text>
                      <Icon as={PiPresentationChartLight} fontSize={'35px'} />
                    </HStack>

                    <Grid w={"100%"} gap={6} templateColumns={{ base: "repeat(1, 1fr)", "2xl": "repeat(2, 1fr)" }}>
                      {groupedBody.map((group, index) => {
                        const total = groupTotals?.[index];

                        return (
                          <Box
                            key={`body-group-${index}`}
                            p={4}
                            borderRadius="20px"
                            borderWidth="1px"
                            borderColor="gray.300"
                            bg="gray.50"
                            w="100%"
                          >
                            <SimpleGrid columns={[1, 2, 3]} spacing={5} w="100%">
                              {group.map((item) => {
                                const value = bodyStatsData?.[item.label];
                                const percentOfGroup = percent(value, total);
                                const helpText = `٪${percentOfGroup} از کل بی حجاب و ناقص حجاب`

                                return (
                                  <StatCard
                                    key={item.type}
                                    label={item.label}
                                    type={item.type}
                                    value={value}
                                    isLoadingChart={isLoadingBodyStats}
                                    helpText={helpText}
                                  />
                                )
                              })}
                            </SimpleGrid>
                          </Box>
                        )
                      })}
                    </Grid>
                  </Box>

                  <Box
                    w="100%"
                    as={VStack}
                    align="start"
                    spacing={8}
                    p={6}
                    borderRadius={'30px'}
                    borderWidth="1px"
                    borderColor="gray.200"
                    bg="white"
                    mb={6}
                  >
                    <HStack alignItems={'center'} mb={'20px'} justifyContent={'space-between'} w={'100%'}>
                      <Text fontSize="15px" fontWeight="bold">
                        آمار برهنگی (رکن آبادی)
                      </Text>
                      <Icon as={PiPresentationChartLight} fontSize={'35px'} />
                    </HStack>

                    <Grid w={"100%"} gap={6} templateColumns={{ base: "repeat(1, 1fr)", "2xl": "repeat(2, 1fr)" }}>
                      {roknAbadigroupedBody.map((group, index) => {
                        const total = roknAbadigroupTotals?.[index];

                        return (
                          <Box
                            key={`body-group-${index}`}
                            p={4}
                            borderRadius="20px"
                            borderWidth="1px"
                            borderColor="gray.300"
                            bg="gray.50"
                            w="100%"
                          >
                            <SimpleGrid columns={[1, 2, 3]} spacing={5} w="100%">
                              {group.map((item) => {
                                const value = roknAbadiStatsData?.[item.label];
                                const percentOfGroup = percent(value, total);
                                const helpText = `٪${percentOfGroup} از کل بی حجاب و ناقص حجاب`

                                return (
                                  <StatCard
                                    key={item.type}
                                    label={item.label}
                                    type={item.type}
                                    value={value}
                                    isLoadingChart={isLoadingRoknData}
                                    helpText={helpText}
                                  />
                                )
                              })}
                            </SimpleGrid>
                          </Box>
                        )
                      })}
                    </Grid>
                  </Box>
                </VStack>
              </HStack>
            </Grid>
          </TabPanel>
          <TabPanel p={0}>
            <Statistics />
          </TabPanel>
        </TabPanels>
      </Tabs>

      <Modal isOpen={isOpenRelative} onClose={onCloseRelative} size={'4xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingDateHistogram ? <Center><Spinner /> </Center> : <Box w={'100%'} height={'700px'} >
              {dataDateHistogram && (
                <LineChart rawData={dataDateHistogram} title={'نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص'} />
              )}
            </Box>}
          </ModalBody>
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
        </ModalContent>
      </Modal>


      {/* <DrawerSetting onOpen={onOpen} onClose={onClose} isOpen={isOpen} setFilters={setFilters} filters={filters} /> */}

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
