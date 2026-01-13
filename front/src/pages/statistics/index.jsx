import {
  Box,
  Text,
  SimpleGrid,
  VStack,
  HStack,
  IconButton,
  Button,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalBody,
  ModalContent,
  Grid,
  GridItem,
  Card,
  Input,
  InputGroup,
  InputRightElement,
  UnorderedList,
  Tooltip,
  useColorModeValue,
  Icon,
  Badge,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerBody,
  ModalCloseButton,
  Spinner,
  Center,
  Checkbox,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import SubLayout from "../../components/ui/sub-layout";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import { useState, useEffect } from "react";
import useSWR from "swr";
import MainLayout from "../../components/ui/main-layout";
import Player1 from "../../components/players";
import FilterDrawer from "../../components/FilterDrawer";
import { IoCameraOutline, IoSearch } from "react-icons/io5";
import { DebouncedInput } from "../../components/base/input";
import {
  MdOutlineHistoryToggleOff,
  MdOutlineVideoCameraFront,
} from "react-icons/md";
import { getConfig } from "../../config";
import { AiOutlineFilter } from "react-icons/ai";
import DateRangeFilter from "../../components/ui/DateRangeFilter";
import persian from "react-date-object/calendars/persian";
import DateObject from "react-date-object";
import { FaChartLine } from "react-icons/fa";
import StackedBarChart from "../../components/chart/StackedBarChart";
import LineChart from "../../components/chart/LineChart";
import { CiBoxList } from "react-icons/ci";
import { PiPresentationChartLight } from "react-icons/pi";
import NudityStats from "../../components/ui/NudityStats";
import NudityStats2 from "../../components/ui/NudityStats2";
import StatCard from "../../components/ui/StatCard";
import { keyframes } from "@emotion/react";
import { GiCctvCamera } from "react-icons/gi";
import { FaPerson } from "react-icons/fa6";
import GrowthCard from "../../components/ui/GrowthCard";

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
];

const roknAbadiBodyList = [
  { label: "سینه عریان کامل", type: "chestNudity", group: "chest" },
  { label: "سینه عریان ناقص", type: "chestPartial", group: "chest2" },
  { label: "سینه پوشیده", type: "chestCoverage", group: "chest3" },

  { label: "دست آرنج عریان کامل", type: "handNudity", group: "hand" },
  { label: "دست آرنج عریان ناقص", type: "handPartial", group: "hand2" },
  { label: "دست آرنج پوشیده", type: "handCoverage", group: "hand3" },

  { label: "دست بازو عریان کامل", type: "armNudity", group: "arm" },
  { label: "دست بازو عریان ناقص", type: "armPartial", group: "arm2" },
  { label: "دست بازو پوشیده", type: "armCoverage", group: "arm3" },

  { label: "پا عریان کامل", type: "legNudity", group: "leg" },
  { label: "پا عریان ناقص", type: "legPartial", group: "leg2" },
  { label: "پا پوشیده", type: "legCoverage", group: "leg3" },

  { label: "ران عریان", type: "thighNudity", group: "thigh" },
  { label: "ران پوشیده", type: "thighCoverage", group: "thigh2" },

  { label: "شکم عریان", type: "bellyNudity", group: "belly" },
  { label: "شکم پوشیده", type: "bellyCoverage", group: "belly2" },
];

const roknAbadiBodyList2 = [
  { label: "چسبانی پایین تنه", type: "thighNudity", group: "chest" },
  { label: "غیر چسبانی پایین تنه", type: "thighNudity", group: "chest" },
  { label: "چسبانی بالا تنه", type: "chestCoverage", group: "chest" },
  { label: "غیر چسبانی بالا تنه", type: "chestCoverage", group: "chest" },
];

const ripple = keyframes`
  0% { transform: scale(0.8); opacity: 1; }
  70% { transform: scale(2.5); opacity: 0; }
  100% { opacity: 0; }
`;

const Index = ({ enableCameraFilters = false }) => {
  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const today = new DateObject({ calendar: persian });
  const oneMinuteLater = today.add(2, "minutes");
  const weekAgo = new DateObject(today).subtract(1, "days"); // ← fixed this line

  const [fromDate, setFromDate] = useState(weekAgo);
  const [toDate, setToDate] = useState(oneMinuteLater);

  const [stopRequest, setStopRequest] = useState(false);

  const [mounted, setMounted] = useState("");
  const [streaming, setStreaming] = useState("");
  const [kind, setKind] = useState("");

  const [firstFetching, setFirstFetching] = useState(false);
  const {
    isOpen: isOpenResult,
    onClose: onCloseResult,
    onOpen: onOpenResult,
  } = useDisclosure();

  const {
    isOpen: isOpenFilter,
    onClose: onCloseFilter,
    onOpen: onOpenFilter,
  } = useDisclosure();
  const { isOpen: isOpenModal, onClose: onCloseModal } = useDisclosure();

  const {
    isOpen: isOpenRelative,
    onClose: onCloseRelative,
    onOpen: onOpenRelative,
  } = useDisclosure();
  const {
    isOpen: isOpenRelativePercent,
    onClose: onCloseRelativePercent,
    onOpen: onOpenRelativePercent,
  } = useDisclosure();

  const {
    isOpen: isOpenRelative2,
    onClose: onCloseRelative2,
    onOpen: onOpenRelative2,
  } = useDisclosure();
  const {
    isOpen: isOpenRelativePercent2,
    onClose: onCloseRelativePercent2,
    onOpen: onOpenRelativePercent2,
  } = useDisclosure();

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, "") || "",
    phone_number: withDefault(StringParam, "") || "",
    id: withDefault(StringParam, "") || "",
    national_number: withDefault(StringParam, "") || "",
    city: withDefault(StringParam, "") || "",
    date: withDefault(StringParam, "") || "",
    option: withDefault(BooleanParam, 1),
    stream: withDefault(NumberParam, 0),
    stream_id: withDefault(StringParam, ""),
    menu: withDefault(BooleanParam, true),
    page: withDefault(NumberParam, 1),
    search: withDefault(StringParam, ""),
    camera_selected: withDefault(StringParam, "1"),
    selected_camera: withDefault(StringParam, ""),
    number_camera: withDefault(NumberParam, 0),
    kind: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [0, 1]),
    online: withDefault(ArrayParam, [0, 1]),
    camera_type: withDefault(ArrayParam, ["sabet", "mardomi"]),
    leader_group_id: withDefault(StringParam, ""),
    duration: withDefault(StringParam, "7200"),
    duration_rate: withDefault(StringParam, "7200"),
    histogram_number: withDefault(StringParam, "1"),
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const today = new DateObject({ calendar: persian });
      const weekAgo = new DateObject(today.add(2, "minutes")).subtract(
        1,
        "days"
      ); // ← fixed this line
      setFromDate(weekAgo);
      setToDate(today);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const { data: dataChart, isLoading: isLoadingChart } = useSWR(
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

  const { data: dataCameraStream } = useSWR(
    `/v2/stream/?status=true&search_param=${
      filters?.search || ""
    }&limit=3&page=${filters?.page}&kind=${filters?.kind}&is_streaming=${
      filters?.is_streaming
    }&leader_group_id=${filters?.leader_group_id}`,
    null,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );
  const { data: dataCameraStream2, isLoading: isLoadingStream } = useSWR(
    `/v2/stream/?status=true&search_param=${filters?.search || ""}&kind=${
      filters?.kind
    }&is_streaming=${filters?.is_streaming}&leader_group_id=${
      filters?.leader_group_id || ""
    }${filters?.online && `&online=${filters?.online}`}&limit=700`,
    null,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      onSuccess: (data) => {
        setFilters({ selected_camera: data?.data?.map((it) => it?.id) });
      },
    }
  );
  const { data: dataGroup } = useSWR(
    `/v2/stream/camera_groups?group_type=${
      filters?.kind?.length > 1
        ? ""
        : filters?.kind == "1"
        ? "mardomi"
        : "sabet"
    }`
  );

  const { data: dataDashboardDay } = useSWR(
    `/v2/stream/stream_dashboard?period=day&dashboard_type=statistics&stream_id=${filters?.selected_camera}&duration=${filters?.duration_rate}`,
    { refreshInterval: 3000 }
  );
  const { data: dataDashboardWeek } = useSWR(
    `/v2/stream/stream_dashboard?period=week&dashboard_type=statistics&stream_id=${filters?.selected_camera}&duration=${filters?.duration_rate}`,
    { refreshInterval: 3000 }
  );
  const { data: dataDashboardMonth } = useSWR(
    `/v2/stream/stream_dashboard?period=month&dashboard_type=statistics&stream_id=${filters?.selected_camera}&duration=${filters?.duration_rate}`,
    { refreshInterval: 3000 }
  );

  const {
    data: dataHourHistogram,
    isLoading: isLoadingHourHistogram,
    mutate: mutateHourHistogram,
  } = useSWR(
    `/v2/stream/stream_dashboard?start_at=${dateRange?.from}&end_at=${dateRange?.to}&dashboard_type=hour_histogram_without_hijab&stream_id=${filters?.selected_camera}`
  );
  const { data: dataDateHistogram, isLoading: isLoadingDateHistogram } = useSWR(
    `/v2/stream/stream_dashboard?dashboard_type=date_histogram_status_hijab&stream_id=${filters?.selected_camera}&date_histogram_number=${filters?.histogram_number}&duration=${filters?.duration_rate}`
  );
  const { data: dataPercentHistogram, isLoading: isLoadingPercentHistogram } =
    useSWR(
      `/v2/stream/stream_dashboard?dashboard_type=percent_date_histogram_status_hijab&stream_id=${filters?.selected_camera}&date_histogram_number=${filters?.histogram_number}&duration=${filters?.duration_rate}`
    );

  useEffect(() => {
    if (!isOpenModal) {
      setFilters({ stream_id: "" });
    }
  }, [isOpenModal]);

  useEffect(() => {
    if (dataCameraStream?.data && !firstFetching) {
      setFirstFetching(true);
      setFilters({ selected_camera: dataCameraStream?.data?.[0]?.id });
    }
  }, [dataCameraStream?.data]);

  useEffect(() => {
    setFilters({ page: Math.ceil(filters?.number_camera / 3) || 1 });
  }, [filters?.selected_camera]);

  useEffect(() => {
    if (filters?.search) {
      setFilters({
        selected_camera: dataCameraStream2?.data?.[0]?.id,
        page: 1,
      });
    }
  }, [filters?.search]);

  const handleDateChange = (range) => {
    setDateRange(range);
  };

  useEffect(() => {
    mutateHourHistogram();
  }, [mutateHourHistogram]);

  const total = dataChart?.total_unique_ids;
  const nonUniqueTotal = dataChart?.total_non_unique_ids;
  const up_stream_per_minutes = dataChart?.up_stream_per_minutes;

  const men =
    dataChart?.genders?.find((g) => g.gender === "مرد")?.unique_id_count || 0;
  const nonUniqueMen =
    dataChart?.genders?.find((g) => g.gender === "مرد")?.non_unique_id_count ||
    0;

  const womenData = dataChart?.genders?.find((g) => g.gender === "زن");
  const women = womenData?.unique_id_count || 0;
  const nonUniqueWomen = womenData?.non_unique_id_count;

  const machineSms = dataChart?.send_sms_1;
  const humanPrimarySms = dataChart?.send_sms_2;
  const humanFinallySms = dataChart?.send_sms_3;
  const hijabData = womenData?.hijab_class_distribution || {};

  const withHijab = hijabData["با حجاب"]?.unique || 0;
  const withHijabNonUnique = hijabData["با حجاب"]?.non_unique || 0;

  const withoutHijab = hijabData["بی حجاب"]?.unique || 0;
  const withoutHijabNonUnique = hijabData["بی حجاب"]?.non_unique || 0;

  const partialHijab = hijabData["حجاب ناقص"]?.unique || 0;
  const partialHijabNonUnique = hijabData["حجاب ناقص"]?.non_unique || 0;

  const percent = (num, base) => {
    const result = (num / base) * 100;
    return !result ? 0 : result.toFixed(1);
  };

  return (
    <MainLayout>
      <Grid
        templateColumns="repeat(5, 1fr)"
        gap={6}
        w={"100%"}
        h={"100vh"}
        alignItems={"start"}
        pl={"20px"}
      >
        <HStack
          as={GridItem}
          colSpan={5}
          backgroundColor={"#f1f5f9"}
          backgroundImage={"../../public/Group.png"}
          backgroundSize={"cover"}
          w={"100%"}
          height={"100vh"}
          overflowY={"scroll"}
        >
          <FilterDrawer
            isOpen={isOpenFilter}
            onClose={onCloseFilter}
            title={"فیلم آنلاین"}
            size="sm"
            sidebar={
              <SubLayout
                dataGroup={dataGroup}
                setMounted={setMounted}
                setStreaming={setStreaming}
                setKind={setKind}
              />
            }
          />

          <VStack
            transition={".5s"}
            px={"20px"}
            sx={{ "::-webkit-scrollbar": { display: "none" } }}
            w={"100%"}
            gap={"0px"}
            justifyContent={"start"}
            mt={window.innerWidth > 1600 ? "0px" : "0px"}
            height={"100vh"}
            alignItems={"start"}
          >
            <HStack w={"100%"} justifyContent={"start"} mb={"20px"}>
              <DateRangeFilter
                stopRequest={stopRequest}
                setStopRequest={setStopRequest}
                onDateChange={handleDateChange}
                setToDate={setToDate}
                toDate={toDate}
                setFromDate={setFromDate}
                fromDate={fromDate}
                weekAgo={weekAgo}
                today={today}
                Cameralength={
                  enableCameraFilters
                    ? filters?.selected_camera?.split(",")?.length
                    : ""
                }
              />
              {enableCameraFilters && (
                <HStack justifyContent={"start"}>
                  <Tooltip label="پاسخ فیلتر">
                    <IconButton
                      icon={<CiBoxList fontSize={"20px"} />}
                      onClick={onOpenResult}
                      backgroundColor={"#0F172A"}
                      color={"white"}
                      borderRadius={"12px"}
                      shadow={"md"}
                    />
                  </Tooltip>
                  <Tooltip label="فیلتر">
                    <IconButton
                      icon={<AiOutlineFilter fontSize={"20px"} />}
                      onClick={onOpenFilter}
                      backgroundColor={"#0F172A"}
                      color={"white"}
                      borderRadius={"12px"}
                      shadow={"md"}
                    />
                  </Tooltip>
                </HStack>
              )}
            </HStack>
            <Box
              w="100%"
              as={VStack}
              align="start"
              spacing={4}
              p={6}
              borderRadius={"30px"}
              borderWidth="1px"
              borderColor="gray.200"
              bg="white"
              mb={6}
            >
              <HStack
                alignItems={"center"}
                mb={"20px"}
                justifyContent={"space-between"}
                w={"100%"}
              >
                <Text fontSize="15px" fontWeight="bold">
                  آمار براساس 24 ساعت گذشته از {dataChart?.unique_stream_count || "--"}{" "}
                  دوربین
                </Text>
                <Icon as={PiPresentationChartLight} fontSize={"35px"} />
              </HStack>
              <SimpleGrid columns={[1, 2, 3, 4, 5]} spacing={5} w="100%">
                <StatCard
                  label="کل افراد"
                  value={total}
                  type="total"
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={nonUniqueTotal}
                />
                <StatCard
                  label="تعداد مردان"
                  value={men}
                  helpText={`٪${percent(men, total)} از کل افراد`}
                  type="men"
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={nonUniqueMen}
                />
                <StatCard
                  label="تعداد زنان"
                  value={women}
                  helpText={`٪${percent(women, total)} از کل افراد`}
                  type="women"
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={nonUniqueWomen}
                />
                <StatCard
                  label="با حجاب"
                  value={withHijab}
                  helpText={`٪${percent(withHijab, women)} از زنان`}
                  type="hijab"
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={withHijabNonUnique}
                />
                <StatCard
                  label="بی حجاب"
                  value={withoutHijab}
                  helpText={`٪${percent(withoutHijab, women)} از زنان`}
                  type="noHijab"
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={withoutHijabNonUnique}
                />
                <StatCard
                  label="حجاب ناقص"
                  value={partialHijab}
                  helpText={`٪${percent(partialHijab, women)} از زنان`}
                  type="partial"
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={partialHijabNonUnique}
                />
                <StatCard
                  label="تشخیص ماشینی ارسال پیامک"
                  value={machineSms}
                  helpText={`٪${percent(
                    machineSms,
                    withoutHijab + withHijab
                  )} از زنان`}
                  type="sms"
                  isLoadingChart={isLoadingChart}
                />
                <StatCard
                  label="کنترل اولیه انسانی ماشین در ارسال پیامک"
                  value={humanPrimarySms}
                  helpText={`٪${percent(
                    humanPrimarySms,
                    withoutHijab + withHijab
                  )} از زنان`}
                  type="sms_1"
                  isLoadingChart={isLoadingChart}
                />
                <StatCard
                  label="کنترل نهایی انسانی ماشین در ارسال پیامک"
                  value={humanFinallySms}
                  helpText={`٪${percent(
                    humanFinallySms,
                    withoutHijab + withHijab
                  )} از زنان`}
                  type="sms_2"
                  isLoadingChart={isLoadingChart}
                />
              </SimpleGrid>
            </Box>
            <Box
              w="100%"
              as={VStack}
              align="start"
              spacing={4}
              p={6}
              borderRadius={"30px"}
              borderWidth="1px"
              borderColor="gray.200"
              bg="white"
              mb={6}
            >
              <HStack
                alignItems={"center"}
                mb={"20px"}
                justifyContent={"space-between"}
                w={"100%"}
              >
                <HStack w={"100%"} justifyContent={"start"}>
                  <Text fontSize={"15px"} fontWeight={"bold"} mb={"0px"}>
                    {" "}
                    نرخ براساس روشن بودن واحد دوربین از{" "}
                  </Text>
                  <HStack>
                    <Button
                      fontSize={"xs"}
                      size={"xs"}
                      colorScheme="teal"
                      variant={
                        filters?.duration == "86400" ? "solid" : "outline"
                      }
                      border={"1px"}
                      onClick={() => setFilters({ duration: "86400" })}
                      borderRadius={"8px"}
                      shadow={"sm"}
                    >
                      24 ساعت
                    </Button>
                    <Button
                      fontSize={"xs"}
                      size={"xs"}
                      colorScheme="teal"
                      variant={
                        filters?.duration == "43200" ? "solid" : "outline"
                      }
                      border={"1px"}
                      onClick={() => setFilters({ duration: "43200" })}
                      borderRadius={"8px"}
                      shadow={"sm"}
                    >
                      12 ساعت
                    </Button>
                    <Button
                      fontSize={"xs"}
                      size={"xs"}
                      colorScheme="teal"
                      variant={
                        filters?.duration == "7200" ? "solid" : "outline"
                      }
                      border={"1px"}
                      onClick={() => setFilters({ duration: "7200" })}
                      borderRadius={"8px"}
                      shadow={"sm"}
                    >
                      120دقیقه
                    </Button>
                    <Button
                      fontSize={"xs"}
                      size={"xs"}
                      colorScheme="teal"
                      variant={
                        filters?.duration == "3600" ? "solid" : "outline"
                      }
                      border={"1px"}
                      onClick={() => setFilters({ duration: "3600" })}
                      borderRadius={"8px"}
                      shadow={"sm"}
                    >
                      60دقیقه
                    </Button>
                    <Button
                      fontSize={"xs"}
                      size={"xs"}
                      colorScheme="teal"
                      variant={
                        filters?.duration == "1800" ? "solid" : "outline"
                      }
                      border={"1px"}
                      onClick={() => setFilters({ duration: "1800" })}
                      borderRadius={"8px"}
                      shadow={"sm"}
                    >
                      30دقیقه
                    </Button>
                    <Button
                      fontSize={"xs"}
                      size={"xs"}
                      colorScheme="teal"
                      variant={filters?.duration == "600" ? "solid" : "outline"}
                      border={"1px"}
                      onClick={() => setFilters({ duration: "600" })}
                      borderRadius={"8px"}
                      shadow={"sm"}
                    >
                      10دقیقه
                    </Button>
                    <Button
                      fontSize={"xs"}
                      size={"xs"}
                      colorScheme="teal"
                      variant={filters?.duration == "60" ? "solid" : "outline"}
                      border={"1px"}
                      onClick={() => setFilters({ duration: "60" })}
                      borderRadius={"8px"}
                      shadow={"sm"}
                    >
                      1دقیقه
                    </Button>
                  </HStack>
                </HStack>
                <Icon as={PiPresentationChartLight} fontSize={"35px"} />
              </HStack>

              <SimpleGrid columns={[1, 2, 3, 4, 5]} spacing={5} w="100%">
                <StatCard
                  label="کل افراد"
                  value={total}
                  type="total"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={nonUniqueTotal}
                />
                <StatCard
                  label="تعداد مردان"
                  value={men}
                  helpText={`٪${percent(men, total)} از کل افراد`}
                  type="men"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={nonUniqueMen}
                />
                <StatCard
                  label="تعداد زنان"
                  value={women}
                  helpText={`٪${percent(women, total)} از کل افراد`}
                  type="women"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={nonUniqueWomen}
                />
                <StatCard
                  label="با حجاب"
                  value={withHijab}
                  helpText={`٪${percent(withHijab, women)} از زنان`}
                  type="hijab"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={withHijabNonUnique}
                />
                <StatCard
                  label="بی حجاب"
                  value={withoutHijab}
                  helpText={`٪${percent(withoutHijab, women)} از زنان`}
                  type="noHijab"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={withoutHijabNonUnique}
                />
                <StatCard
                  label="حجاب ناقص"
                  value={partialHijab}
                  helpText={`٪${percent(partialHijab, women)} از زنان`}
                  type="partial"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                  nonUniqueCount={partialHijabNonUnique}
                />
                <StatCard
                  label="تشخیص ماشینی ارسال پیامک"
                  value={machineSms}
                  helpText={`٪${percent(
                    machineSms,
                    withoutHijab + withHijab
                  )} از زنان`}
                  type="sms"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                />
                <StatCard
                  label="کنترل اولیه انسانی ماشین در ارسال پیامک"
                  value={humanPrimarySms}
                  helpText={`٪${percent(
                    humanPrimarySms,
                    withoutHijab + withHijab
                  )} از زنان`}
                  type="sms_1"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                />
                <StatCard
                  label="کنترل نهایی انسانی ماشین در ارسال پیامک"
                  value={humanFinallySms}
                  helpText={`٪${percent(
                    humanFinallySms,
                    withoutHijab + withHijab
                  )} از زنان`}
                  type="sms_2"
                  up_stream_per_minutes={up_stream_per_minutes}
                  isLoadingChart={isLoadingChart}
                />
              </SimpleGrid>
            </Box>
            <Box
              w="100%"
              as={VStack}
              align="start"
              spacing={4}
              p={6}
              borderRadius={"30px"}
              borderWidth="1px"
              borderColor="gray.200"
              bg="white"
              mb={6}
            >
              <HStack w={"100%"} justifyContent={"start"} mb={"0px"}>
                <HStack w={"100%"} justifyContent={"space-between"} mb={"10px"}>
                  <Text
                    fontSize={"15px"}
                    fontWeight={"bold"}
                    mb={"0px"}
                    w={"300px"}
                    textAlign={"start"}
                  >
                    تاریخچه بی حجابی
                  </Text>
                  <Icon as={MdOutlineHistoryToggleOff} fontSize={"35px"} />
                </HStack>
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

              <Box
                w={"100%"}
                as={VStack}
                justifyContent={"start"}
                alignItems={"start"}
                mt={"20px"}
              >
                <HStack w={"100%"} justifyContent={"space-between"} mb={"10px"}>
                  <HStack>
                    <Text
                      fontSize={"15px"}
                      fontWeight={"bold"}
                      mb={"0px"}
                      w={"fit-content"}
                      textAlign={"start"}
                    >
                      تاریخچه نرخ براساس روشن بودن واحد دوربین از
                    </Text>

                    <HStack>
                      <Button
                        fontSize={"xs"}
                        size={"xs"}
                        colorScheme="teal"
                        variant={
                          filters?.duration_rate == "86400"
                            ? "solid"
                            : "outline"
                        }
                        border={"1px"}
                        onClick={() => setFilters({ duration_rate: "86400" })}
                        borderRadius={"8px"}
                        shadow={"sm"}
                      >
                        24 ساعت
                      </Button>
                      <Button
                        fontSize={"xs"}
                        size={"xs"}
                        colorScheme="teal"
                        variant={
                          filters?.duration_rate == "43200"
                            ? "solid"
                            : "outline"
                        }
                        border={"1px"}
                        onClick={() => setFilters({ duration_rate: "43200" })}
                        borderRadius={"8px"}
                        shadow={"sm"}
                      >
                        12 ساعت
                      </Button>
                      <Button
                        fontSize={"xs"}
                        size={"xs"}
                        colorScheme="teal"
                        variant={
                          filters?.duration_rate == "7200" ? "solid" : "outline"
                        }
                        border={"1px"}
                        onClick={() => setFilters({ duration_rate: "7200" })}
                        borderRadius={"8px"}
                        shadow={"sm"}
                      >
                        120دقیقه
                      </Button>
                      <Button
                        fontSize={"xs"}
                        size={"xs"}
                        colorScheme="teal"
                        variant={
                          filters?.duration_rate == "3600" ? "solid" : "outline"
                        }
                        border={"1px"}
                        onClick={() => setFilters({ duration_rate: "3600" })}
                        borderRadius={"8px"}
                        shadow={"sm"}
                      >
                        60دقیقه
                      </Button>
                      <Button
                        fontSize={"xs"}
                        size={"xs"}
                        colorScheme="teal"
                        variant={
                          filters?.duration_rate == "1800" ? "solid" : "outline"
                        }
                        border={"1px"}
                        onClick={() => setFilters({ duration_rate: "1800" })}
                        borderRadius={"8px"}
                        shadow={"sm"}
                      >
                        30دقیقه
                      </Button>
                      <Button
                        fontSize={"xs"}
                        size={"xs"}
                        colorScheme="teal"
                        variant={
                          filters?.duration_rate == "600" ? "solid" : "outline"
                        }
                        border={"1px"}
                        onClick={() => setFilters({ duration_rate: "600" })}
                        borderRadius={"8px"}
                        shadow={"sm"}
                      >
                        10دقیقه
                      </Button>
                      <Button
                        fontSize={"xs"}
                        size={"xs"}
                        colorScheme="teal"
                        variant={
                          filters?.duration_rate == "60" ? "solid" : "outline"
                        }
                        border={"1px"}
                        onClick={() => setFilters({ duration_rate: "60" })}
                        borderRadius={"8px"}
                        shadow={"sm"}
                      >
                        1دقیقه
                      </Button>
                    </HStack>
                  </HStack>
                </HStack>
                <SimpleGrid
                  columns={[1, null, 3]}
                  spacing={6}
                  w="100%"
                  dir="rtl"
                >
                  <GrowthCard
                    title="بی حجابی نسبت به 24 ساعت گذشته"
                    before={
                      dataDashboardDay?.before /
                      dataDashboardDay?.before_up_stream_per_minutes
                    }
                    last={
                      dataDashboardDay?.last /
                      dataDashboardDay?.last_up_stream_per_minutes
                    }
                    percent={
                      ((dataDashboardDay?.last /
                        dataDashboardDay?.last_up_stream_per_minutes -
                        dataDashboardDay?.before /
                          dataDashboardDay?.before_up_stream_per_minutes) /
                        (dataDashboardDay?.before /
                          dataDashboardDay?.before_up_stream_per_minutes)) *
                      100
                    }
                    onOpenRelative={onOpenRelative2}
                    onOpenRelativePercent={onOpenRelativePercent2}
                    setFilters={setFilters}
                    filters={filters}
                    number={1}
                  />
                  <GrowthCard
                    title="بی حجابی نسبت به هفت روز گذشته"
                    before={
                      dataDashboardWeek?.before /
                      dataDashboardWeek?.before_up_stream_per_minutes
                    }
                    last={
                      dataDashboardWeek?.last /
                      dataDashboardWeek?.last_up_stream_per_minutes
                    }
                    percent={
                      ((dataDashboardWeek?.last /
                        dataDashboardWeek?.last_up_stream_per_minutes -
                        dataDashboardWeek?.before /
                          dataDashboardWeek?.before_up_stream_per_minutes) /
                        (dataDashboardWeek?.before /
                          dataDashboardWeek?.before_up_stream_per_minutes)) *
                      100
                    }
                    onOpenRelative={onOpenRelative2}
                    onOpenRelativePercent={onOpenRelativePercent2}
                    setFilters={setFilters}
                    filters={filters}
                    number={7}
                  />
                  <GrowthCard
                    title="بی حجابی نسبت به سی روز گذشته"
                    before={
                      dataDashboardMonth?.before /
                      dataDashboardMonth?.before_up_stream_per_minutes
                    }
                    last={
                      dataDashboardMonth?.last /
                      dataDashboardMonth?.last_up_stream_per_minutes
                    }
                    percent={
                      ((dataDashboardMonth?.last /
                        dataDashboardMonth?.last_up_stream_per_minutes -
                        dataDashboardMonth?.before /
                          dataDashboardMonth?.before_up_stream_per_minutes) /
                        (dataDashboardMonth?.before /
                          dataDashboardMonth?.before_up_stream_per_minutes)) *
                      100
                    }
                    onOpenRelative={onOpenRelative2}
                    onOpenRelativePercent={onOpenRelativePercent2}
                    setFilters={setFilters}
                    filters={filters}
                    number={30}
                  />
                </SimpleGrid>
              </Box>

              {isLoadingHourHistogram ? (
                <Spinner />
              ) : (
                <Card
                  shadow={"md"}
                  w={"100%"}
                  height={"700px"}
                  bg={"gray.50"}
                  boxShadow={"none"}
                  borderRadius={"30px"}
                  border={"1px"}
                  borderColor={"gray.300"}
                >
                  {dataHourHistogram && (
                    <StackedBarChart
                      rawData={dataHourHistogram}
                      loading={isLoadingHourHistogram}
                    />
                  )}
                </Card>
              )}
            </Box>

            {/* <NudityStats
              bodyList={bodyList}
              statsData={bodyStatsData}
              isLoading={isLoadingBodyStats}
              title={"آمار برهنگی"}
              isNudity
            /> */}
            <NudityStats2
              bodyList={roknAbadiBodyList2}
              statsData={bodyStatsData}
              isLoading={isLoadingRoknData}
              title={`آمار بد پوششی براساس 24 ساعت گذشته از ${
                dataChart?.unique_stream_count || "--"
              }${" "}
                  دوربین`}
              percentLabel={false}
            />
            <NudityStats
              bodyList={roknAbadiBodyList}
              statsData={roknAbadiStatsData}
              isLoading={isLoadingRoknData}
              title={`آمار عریانی براساس 24 ساعت گذشته از ${
                dataChart?.unique_stream_count || "--"
              }${" "}
                  دوربین`}
              withoutHijab={withoutHijab}
              partialHijab={partialHijab}
              total={total}
              humanFinallySms={humanFinallySms}
            />
            {/* <NudityStats
              bodyList={roknAbadiBodyList}
              statsData={roknAbadiStatsData}
              isLoading={isLoadingRoknData}
              title={"آمار برهنگی - نظارت اولیه انسانی"}
            />
            <NudityStats
              bodyList={roknAbadiBodyList}
              statsData={roknAbadiStatsData}
              isLoading={isLoadingRoknData}
              title={"آمار برهنگی - نظارت نهایی انسانی"}
            /> */}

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
          </VStack>
        </HStack>

        <Drawer
          isOpen={isOpenResult}
          placement="left"
          onClose={onCloseResult}
          size={"md"}
        >
          <DrawerOverlay />
          <DrawerContent>
            <DrawerBody padding={"0px"} mt={"10px"}>
              <VStack
                as={GridItem}
                colSpan={1}
                h={"calc(100vh - 10px)"}
                w={"100%"}
                variant={"outline"}
                overflowY={"scroll"}
                padding={"20px"}
              >
                <HStack mb={"5px"} w={"100%"}>
                  <InputGroup>
                    <Input
                      placeholder="جست و جو..."
                      as={DebouncedInput}
                      color={"black"}
                      onChange={(e) => setFilters({ search: e })}
                      bg="gray.50"
                      borderRadius="md"
                      _placeholder={{ color: "gray.500" }}
                    />
                    <InputRightElement>
                      <IoSearch />
                    </InputRightElement>
                  </InputGroup>
                </HStack>
                {isLoadingStream ? (
                  <Center>
                    <Spinner />
                  </Center>
                ) : (
                  <UnorderedList
                    border={"1px"}
                    borderColor={"gray.200"}
                    borderRadius={"10px"}
                    padding={"10px"}
                    w={"100%"}
                    mr={"0px"}
                  >
                    {dataCameraStream2?.data?.map((item) => {
                      const id = String(item?.id);
                      const selected =
                        filters.selected_camera?.split(",") || [];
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
                          updated = selected.filter((camId) => camId !== id);
                        }

                        setFilters({
                          selected_camera: updated.join(","),
                        });
                      };

                      return (
                        <Box
                          key={item?.id}
                          p={4}
                          mt={"5px"}
                          borderRadius={"20px"}
                          bg={
                            filters?.selected_camera?.includes(item?.id)
                              ? "blue.50"
                              : "white"
                          }
                          borderWidth={1}
                          borderColor={
                            filters?.selected_camera?.includes(item?.id)
                              ? "blue.300"
                              : "gray.300"
                          }
                          cursor="pointer"
                          _hover={{ bg: "gray.50", shadow: "sm" }}
                          onClick={() => handleCheckboxChange(!isChecked)}
                        >
                          <HStack spacing={4}>
                            <Checkbox
                              colorScheme="blue"
                              isChecked={filters?.selected_camera?.includes(
                                item?.id
                              )}
                              onChange={(e) => {
                                if (e.target.checked)
                                  setFilters({
                                    selected_camera: item?.id,
                                  });
                              }}
                              pointerEvents={
                                filters?.selected_camera !== item?.id
                                  ? "none"
                                  : "auto"
                              }
                              size={"lg"}
                            />
                            <VStack align="start" spacing={1} w={"100%"}>
                              <HStack
                                w={"100%"}
                                justifyContent={"space-between"}
                              >
                                <HStack gap={"2px"}>
                                  {item?.province && (
                                    <HStack gap={0}>
                                      <Badge shadow={"sm"}>
                                        {item?.province}
                                      </Badge>
                                      <Text>-</Text>
                                    </HStack>
                                  )}
                                  <Badge shadow={"sm"}>{item?.city}</Badge>
                                  <Text>-</Text>
                                  <Badge shadow={"sm"}>
                                    {item?.leader_group?.label}
                                  </Badge>
                                </HStack>
                                <HStack>
                                  <Badge
                                    shadow={"sm"}
                                    colorScheme={
                                      item?.is_stat_ok ? "green" : "red"
                                    }
                                  >
                                    ai
                                  </Badge>
                                  <Badge
                                    shadow={"sm"}
                                    colorScheme={
                                      item?.is_stream_manager_ok
                                        ? "green"
                                        : "red"
                                    }
                                  >
                                    hls
                                  </Badge>
                                </HStack>
                              </HStack>
                              <HStack spacing={1}>
                                <Icon
                                  as={IoCameraOutline}
                                  color="gray.800"
                                  fontSize={"20px"}
                                />
                                <Text
                                  fontSize="md"
                                  fontWeight={"bold"}
                                  color="gray.600"
                                >
                                  {item?.name_1}
                                </Text>
                                (
                                <Text
                                  fontSize="md"
                                  fontWeight={"bold"}
                                  color="gray.600"
                                >
                                  ( شناسه:{item?.id})
                                </Text>
                                )
                              </HStack>
                              <HStack
                                w={"100%"}
                                justifyContent={"space-between"}
                              >
                                {" "}
                                <HStack w={"100%"}>
                                  {item?.is_good ? (
                                    <Badge colorScheme="green" shadow={"sm"}>
                                      مناسب
                                    </Badge>
                                  ) : (
                                    <Badge colorScheme="green" shadow={"sm"}>
                                      نامناسب
                                    </Badge>
                                  )}
                                  <Wrap>
                                    <Badge
                                      as={WrapItem}
                                      shadow={"sm"}
                                      whiteSpace={"normal"}
                                      w={"fit-content"}
                                    >
                                      {item?.explain?.label}
                                    </Badge>
                                  </Wrap>
                                </HStack>
                                <HStack gap={"20px"}>
                                  {item?.kind == "0" ? (
                                    <Icon
                                      as={GiCctvCamera}
                                      fontSize={"20px"}
                                      transform="scaleX(-1)"
                                    />
                                  ) : (
                                    <Icon as={FaPerson} fontSize={"20px"} />
                                  )}
                                  <Box position="relative" ml={"12px"}>
                                    <Box
                                      position="absolute"
                                      top="50%"
                                      left="50%"
                                      transform="translate(-50%, -50%)"
                                      w="10px"
                                      h="10px"
                                      bg={
                                        item?.is_stream_manager_ok
                                          ? "green"
                                          : "red"
                                      }
                                      borderRadius="full"
                                      zIndex={2}
                                    />
                                    <Box
                                      position="absolute"
                                      left={"-5px"}
                                      top={"-5px"}
                                      transform="translate(-50%, -50%)"
                                      w="10px"
                                      h="10px"
                                      border={`2px solid ${
                                        item?.is_stream_manager_ok
                                          ? "green"
                                          : "red"
                                      }`}
                                      borderRadius="full"
                                      animation={`${ripple} 2s infinite ease-out`}
                                    />
                                  </Box>
                                </HStack>
                              </HStack>
                            </VStack>
                          </HStack>
                        </Box>
                      );
                    })}
                  </UnorderedList>
                )}
              </VStack>
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      </Grid>

      <Modal isOpen={isOpenRelative} onClose={onCloseRelative} size={"4xl"}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingDateHistogram ? (
              <Center>
                <Spinner />
              </Center>
            ) : (
              <Box w={"100%"} height={"700px"}>
                {dataDateHistogram && (
                  <LineChart
                    rawData={dataDateHistogram}
                    title={
                      "نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص"
                    }
                  />
                )}
              </Box>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>

      <Modal
        isOpen={isOpenRelativePercent}
        onClose={onCloseRelativePercent}
        size={"4xl"}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingPercentHistogram ? (
              <Center>
                <Spinner />
              </Center>
            ) : (
              <Box w={"100%"} height={"700px"}>
                {dataPercentHistogram && (
                  <LineChart
                    rawData={dataPercentHistogram}
                    title={"نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص"}
                  />
                )}
              </Box>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenRelative2} onClose={onCloseRelative2} size={"4xl"}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingDateHistogram ? (
              <Center>
                <Spinner />
              </Center>
            ) : (
              <Box w={"100%"} height={"700px"}>
                {dataDateHistogram && (
                  <LineChart
                    rawData={dataDateHistogram}
                    title={
                      "نسبت تعداد بی حجاب به تعداد با حجاب و تعداد حجاب ناقص"
                    }
                    devide={true}
                  />
                )}
              </Box>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>

      <Modal
        isOpen={isOpenRelativePercent2}
        onClose={onCloseRelativePercent2}
        size={"4xl"}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            {isLoadingPercentHistogram ? (
              <Center>
                <Spinner />
              </Center>
            ) : (
              <Box w={"100%"} height={"700px"}>
                {dataPercentHistogram && (
                  <LineChart
                    rawData={dataPercentHistogram}
                    title={"نسبت درصد بی حجاب به درصد با حجاب و درصد حجاب ناقص"}
                    devide={true}
                  />
                )}
              </Box>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenModal} onClose={onCloseModal}>
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>
            <Player1
              src={`${getConfig()?.HLS_BASE_URL}${filters?.stream_id}.m3u8`}
            />
          </ModalBody>
        </ModalContent>
      </Modal>
    </MainLayout>
  );
};

export default Index;
