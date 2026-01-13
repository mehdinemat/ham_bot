import { useEffect, useMemo, useRef, useState } from "react";
import MainLayout from "../../components/ui/main-layout";
import {
  Badge,
  Box,
  Button,
  ButtonGroup,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Center,
  chakra,
  Divider,
  Grid,
  GridItem,
  HStack,
  Icon,
  IconButton,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Spinner,
  Stack,
  Tab,
  TabList,
  Tabs,
  Text,
  Tooltip,
  useBoolean,
  useColorModeValue,
  useDisclosure,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import Player from "../../components/players";
import useSWR from "swr";
import moment from "jalali-moment";
import convertToPersianNumber from "../../components/lib/convertPersianNumber";
import _ from "lodash";
import {
  IoAdd,
  IoCheckmarkDoneOutline,
  IoOpenOutline,
  IoRefresh,
  IoRefreshOutline,
} from "react-icons/io5";
import ScoreCircles from "../../components/scoreCircle";
import FilterDrawer from "../../components/FilterDrawer";
import { FaPerson, FaRotate } from "react-icons/fa6";
import Pagination from "../../components/Pagination2";
import { AiOutlineFilter, AiOutlineQuestion } from "react-icons/ai";
import { MdLocationOn, MdOutlineSms } from "react-icons/md";
import { getConfig } from "../../config";
import { motion, AnimatePresence } from "framer-motion";
import { FiHash } from "react-icons/fi";
import { BsCameraReels, BsGenderAmbiguous } from "react-icons/bs";
import { FaChildDress } from "react-icons/fa6";
import { CiPlay1, CiPause1, CiBoxList } from "react-icons/ci";
import SubLayout from "../../components/ui/sub-layout";
import NoFaceRecognition from "../../components/ui/NoFaceRecognition";
import { Resizable } from "re-resizable";
import SafeImage from "../../components/utils/SafeImage";
import { useLocation, useNavigate } from "react-router-dom";
import MapWithAccordion from "../../components/ui/MapWithAccordion";
import MapWithAccordionOffline from "../../components/ui/MapWithAccordianOffline";
import { BiMessageSquareCheck } from "react-icons/bi";
import { keyframes } from "@emotion/react";
import Iran from "../../../public/Iran.json";
import FilterCamerasDrawer from "../../components/FilterCamerasDrawer";
import { GiAges, GiCctvCamera } from "react-icons/gi";
import SmsModal from "../../components/sms/smsModal";
import { PiBatteryEmptyLight } from "react-icons/pi";

const MotionGridItem = motion(GridItem); // تبدیل به Motion component

const MotionStack = chakra(motion.div);

const wave = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.7; }
  100% { transform: scale(1); opacity: 1; }
`;

const trans1 = {
  covered: "پوشیده",
  nude: "عریان کامل",
  semi_nude: "عریان ناقص",
  hide: "نامعلوم",
};
const trans3 = {
  covered: "بدون سنگشور",
  nude: "با سنگشور",
  hide: "سنگشور نامعلوم",
};

const trans2 = {
  belly: "شکم",
  chest: "سینه",
  leg: "پا",
  thigh: "ران",
  hand: "دست آرنج",
  arm: "دست بازو",
  sangshoor_shin: "ساق",
  sangshoor_thigh: "ران",
};

const transNudity = {
  nude: "عریان",
  covered: "پوشیده",
  hide: "نامعلوم",
  loose: "غیر چسبان",
  skiny: "چسبان",
};

const ripple = keyframes`
  0% { transform: scale(0.8); opacity: 1; }
  70% { transform: scale(2.5); opacity: 0; }
  100% { opacity: 0; }
`;

const truncate = (num, decimals) =>
  Math.trunc(num * 10 ** decimals) / 10 ** decimals;

const Main = () => {
  const [changePage, setChangePage] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState("");
  const [firstFetching, setFirstFetching] = useState(false);
  const [firstPage, setFirstPage] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false); // Track image loading state
  const [rotations, setRotations] = useState({});
  const [flag, setFlag] = useBoolean();
  const [mounted, setMounted] = useState(false);
  const [isStreaming, setStreaming] = useState(false);
  const [kind, setKind] = useState(false);
  const [smsDetails, setSmsDetails] = useState("");

  const [getFilters, setGetFilters] = useState(false);

  const {
    isOpen: isOpenSms,
    onOpen: onOpenSms,
    onClose: onCloseSms,
  } = useDisclosure();

  const IranList = useMemo(() => _.groupBy(Iran, "province"), [Iran]);

  const {
    isOpen: isOpenMap,
    onOpen: onOpenMap,
    onClose: onCloseMap,
  } = useDisclosure();
  const {
    isOpen: isOpenResult,
    onOpen: onOpenResult,
    onClose: onCloseResult,
  } = useDisclosure();
  const {
    isOpen: isOpenDetailsSms,
    onOpen: onOpenDetailsSms,
    onClose: onCloseDetailsSms,
  } = useDisclosure();

  const [coordinate, setCoordinate] = useState({
    lat: 50.861383,
    lng: 34.61964,
  });

  const {
    onOpen: onOpenFilter,
    isOpen: isOpenFilter,
    onClose: onCloseFilter,
  } = useDisclosure();

  const itemRefs = useRef({});

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    camera_selected: withDefault(StringParam, "1"),
    page: withDefault(NumberParam, 1),
    page_stream: withDefault(NumberParam, 1),
    search: withDefault(StringParam, ""),
    number_camera: withDefault(NumberParam, 1),
    unique: withDefault(StringParam, "true"),
    kind: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [1, 0]),
    camera_type: withDefault(ArrayParam, ["sabet", "mardomi"]),
    leader_group_id: withDefault(StringParam, ""),
    status: withDefault(StringParam, ""),
    online: withDefault(ArrayParam, [0, 1]),
    surface: withDefault(StringParam, ""),
    fscore: withDefault(StringParam, ""),
    nudities: withDefault(ArrayParam, []),
    gender: withDefault(ArrayParam, []),
    hijab: withDefault(ArrayParam, []),
    classifier: withDefault(ArrayParam, []),
    description: withDefault(ArrayParam, []),
    send_sms: withDefault(ArrayParam, ["all"]),
    is_good: withDefault(StringParam, ""),
    explains: withDefault(ArrayParam, [""]),
    province: withDefault(StringParam, ""),
    city: withDefault(StringParam, ""),
    explain_id: withDefault(StringParam, ""),
    stream_selected: withDefault(StringParam, ""),
  });

  const { data: dataStream, isLoading: isLoadingStream } = useSWR(
    `/v2/stream/live?stream_id=${filters?.camera_selected}&unique=${
      filters?.unique || "false"
    }${filters?.surface && `&surface=${filters?.surface}`}${
      filters?.fscore && `&fscore=${filters?.fscore}`
    }${filters?.gender && `&gender=${filters?.gender?.toString()}`}${
      filters?.hijab && `&hijab=${filters?.hijab?.toString()}`
    }${filters?.nudities && `&nudities=${filters?.nudities?.toString()}`}${
      filters?.classifier &&
      `&classifier=${filters?.classifier?.toString()}&send_sms=${filters?.send_sms?.toString()}`
    }`,
    null,
    { refreshInterval: !flag ? 1000 : false, revalidateOnFocus: false }
  );

  const ids = useMemo(() => dataStream?.map((it) => it?._id), [dataStream]);

  const { data: smsStatus, isLoading: isLoadingStatus } = useSWR(
    ids && `/v2/analyze/sms_status?ids=${ids}`,
    null,
    { keepPreviousData: true }
  );

  const {
    data: dataCameraStream,
    isLoading,
    mutate,
  } = useSWR(
    getFilters &&
      `/v2/stream/?is_streaming=1&kind=${filters?.kind}&leader_group_id=${
        filters?.leader_group_id
      }&limit=3&page=${filters?.page}${
        filters?.status && `&status=${filters?.status}`
      }${filters?.online && `&online=${filters?.online}`}${
        filters?.is_good?.toString() == ""
          ? ""
          : `&is_good=${filters?.is_good?.toString()}`
      }${
        filters?.explains?.toString()
          ? `&explains=${_?.compact(filters?.explains)?.toString()}`
          : ""
      }&province=${filters?.province || ""}&explain_id=${filters?.explain_id}`,
    null,
    {
      onSuccess: (data) => {
        if (!changePage && !firstFetching) {
          // setFilters({ camera_selected: data?.data?.[0]?.id });
        }
        setChangePage(true);
        // setFirstFetching(true);
      },
      refreshInterval: false,
      revalidateIfStale: false,
      revalidateOnFocus: false,
    }
  );
  const {
    data: dataCameraStream2,
    isLoading: isLoading2,
    mutate: mutate2,
  } = useSWR(
    getFilters &&
      `/v2/stream/?is_streaming=1&kind=${filters?.kind}&leader_group_id=${
        filters?.leader_group_id
      }&search_param=${filters?.search || ""}${
        filters?.status && `&status=${filters?.status}`
      }${filters?.online && `&online=${filters?.online}`}&limit=700${
        filters?.explains?.toString()
          ? `&explains=${_?.compact(filters?.explains)?.toString()}`
          : ""
      }&province=${filters?.province || ""}${
        filters?.online && `&online=${filters?.online}`
      }${
        filters?.is_good?.toString() == ""
          ? ""
          : `&is_good=${filters?.is_good?.toString()}`
      }&explain_id=${filters?.explain_id}`,
    null,
    { refreshInterval: false, revalidateOnFocus: false, keepPreviousData: true }
  );

  const { data: dataCamera, mutate: mutateStream } = useSWR(
    `/v2/stream/${localStorage.getItem("live_stream")}`
  );

  const { data: dataExplain, isLoading: isLoadingExplain } =
    useSWR(`/v2/stream/explains`);

  const {
    data: dataGroup,
    isLoading: isLoadingGroup,
    mutate: mutateGroup,
  } = useSWR(
    `/v2/stream/camera_groups?group_type=${
      filters?.kind?.length > 1
        ? ""
        : filters?.kind == "1"
        ? "mardomi"
        : "sabet"
    }`
  );

  const { leader_group, name_1, city, province } = useMemo(
    () =>
      dataCameraStream?.data?.find?.(
        (item) => item?.id == filters?.camera_selected
      ) || [],
    [dataCameraStream?.data]
  );

  const location = useLocation();

  useEffect(() => {
    setMounted(false);
    setStreaming(false);
    setKind(false);
  }, [location.pathname]);

  const handleImageClick = (src) => {
    setImageSrc(src);
    setIsModalOpen(true);
    setIsImageLoaded(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handlePageChange = (e) => {
    setFilters({
      camera_selected: dataCameraStream2?.data?.[(e - 1) * 3]?.id,
    });
    setChangePage(true);
    setFilters({ page: e });
  };
  const getAgeLabel = (age) => {
    if ((age > 18) & (age < 65)) {
      return true;
    }
    return false;
  };
  const getAgeLabelReason = (age) => {
    if (age == 0) return;
    if (age < 18) {
      return "پایین تر از سن مجاز";
    } else if (age > 65) {
      return "بالاتر از سن مجاز";
    } else {
      return false;
    }
  };

  useEffect(() => {
    if (!dataCameraStream2?.data) return;
    const savedFilters = localStorage.getItem("camera_filters");
    if (
      dataCameraStream2?.data &&
      !firstFetching &&
      !filters?.camera_selected
    ) {
      setFirstFetching(true);
      setFirstPage(true);
      setFilters({ camera_selected: dataCameraStream2?.data?.[0]?.id });
    } else if (
      !firstFetching &&
      dataCameraStream2?.data?.find(
        (it) => it?.id == parseInt(filters?.camera_selected)
      )
    ) {
      setFirstFetching(true);
      setFirstPage(true);
      const item = dataCameraStream2?.data.findIndex(
        (cam) => cam.id === parseInt(filters?.camera_selected)
      );
      const { page, number_camera, ...rest } = JSON.parse(savedFilters);
      setFilters({ page: Math?.ceil((item + 1) / 3) });
    } else {
      setFirstPage(true);
    }
  }, [dataCameraStream2?.data]);

  useEffect(() => {
    setFirstFetching(false);
    // setChangePage(false);
  }, [filters?.page]);

  useEffect(() => {
    if (firstPage) {
      setFilters({ page: Math.ceil(filters?.number_camera / 3) || 1 });
    }
  }, [filters?.number_camera]);

  useEffect(() => {
    if (filters?.search) {
      setFilters({ page: 1 });
    }
  }, [filters?.search]);

  const handleRotate = (id) => {
    setRotations((prev) => ({
      ...prev,
      [id]: !prev[id], // Toggle rotation per image ID
    }));
  };

  const borderColor = useColorModeValue("gray.200", "gray.600");

  const handleOpenMap = (lat, lng) => {
    setCoordinate({ lat: lat, lng: lng });
    onOpenMap();
  };

  let parsedResult;

  let labels = [];
  _?.isArray(parsedResult) &&
    parsedResult?.forEach((item) => {
      item.result.forEach((ann) => {
        let polygonlabels = ann.value.polygonlabels;
        if (polygonlabels && polygonlabels.length) {
          labels.push(...polygonlabels);
        }
      });
    });

  useEffect(() => {
    const savedFilters = localStorage.getItem("camera_filters");
    if (savedFilters) {
      const { page, number_camera, ...rest } = JSON.parse(savedFilters);
      // const item = arr.find((obj) => obj.title === myTitle);

      setFilters({ ...rest });
    }
    setGetFilters(true);
  }, []);

  useEffect(() => {
    if (filters) {
      localStorage.setItem("camera_filters", JSON.stringify(filters));
    }
  }, [filters]);

  useEffect(() => {
    if (firstFetching) {
      setFilters({ page: 1 });
      // firstFetching(false);
    }
  }, [
    filters?.kind?.join(","),
    filters?.is_streaming?.join(","),
    filters?.online?.join(","),
  ]);

  return (
    <MainLayout>
      <FilterDrawer
        isOpen={isOpenFilter}
        onClose={onCloseFilter}
        title={"فیلترها"}
        size="xl"
        sidebar={
          <SubLayout
            dataGroup={dataGroup}
            mounted={mounted}
            setMounted={setMounted}
            setKind={setKind}
            kind={kind}
            setStreaming={setStreaming}
            isStreaming={isStreaming}
            multiSubNav
            streamFilters={filters}
            setStreamFilters={setFilters}
            fScore={true}
            proccess={true}
            proccessFilter={false}
            dataExplain={dataExplain}
            iranList={IranList}
          />
        }
      />

      <HStack backgroundColor={"#f1f5f9"} height={"100vh"}>
        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          paddingTop={"20px"}
          px={"20px"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"20px"}
          overflow={"hidden"}
          justifyContent={"space-between"}
          height={"100vh"}
          alignItems={"stretch"}
        >
          {/* <Headerpages filterButton={onOpenFilter} title={'نمایش استریم ها'} /> */}

          <Grid
            templateColumns="repeat(9, 1fr)"
            w={"100%"}
            overflow={"hidden"}
            height={"100vh"}
          >
            <GridItem colSpan={2} w={"100%"} borderRadius={"15px"}>
              <Tabs
                onChange={(e) => setFilters({ unique: !e })}
                variant="soft-rounded"
                colorScheme="blue"
                w={"100%"}
                h={"calc( 100vh - 60px )"}
              >
                <TabList>
                  <HStack w={"90%"} justifyContent={"space-between"}>
                    <HStack>
                      <Tab as={Text} w={"max-content"}>
                        منحصر به فرد
                      </Tab>
                      <Tab>همه</Tab>
                    </HStack>
                    {!flag ? (
                      <CiPause1
                        cursor={"pointer"}
                        fontSize={"30px"}
                        onClick={(e) => setFlag.on()}
                        style={{
                          backgroundColor: "#2d3549",
                          color: "white",
                          padding: "5px",
                          borderRadius: "5px",
                        }}
                      />
                    ) : (
                      <CiPlay1
                        fontSize={"30px"}
                        cursor={"pointer"}
                        onClick={(e) => setFlag.off()}
                        style={{
                          backgroundColor: "#2d3549",
                          color: "white",
                          padding: "5px",
                          borderRadius: "5px",
                        }}
                      />
                    )}
                  </HStack>
                </TabList>
                <VStack
                  w={"100%"}
                  h={"calc( 100vh - 60px )"}
                  overflowY={"scroll"}
                  overflowX={"hidden"}
                >
                  {!dataStream?.length ? (
                    <Stack w={"100%"} alignItems={"start"} padding={"10px"}>
                      <NoFaceRecognition />
                    </Stack>
                  ) : (
                    <Grid
                      w={"100%"}
                      justifyContent={"space-between"}
                      h={"calc( 100vh - 160px )"}
                      templateColumns="repeat(3, 1fr)"
                      padding={"10px"}
                      // onMouseEnter={setFlag.on} onMouseLeave={setFlag.off}
                    >
                      <AnimatePresence mode="popLayout">
                        {dataStream?.map((item) => {
                          const bellyLabel =
                            item?._source?.rokn_abadi_classifier?.belly
                              ?.label != "faild" &&
                            item?._source?.rokn_abadi_classifier?.belly?.label
                              ? trans2?.["belly"] +
                                " " +
                                trans1?.[
                                  item?._source?.rokn_abadi_classifier?.belly
                                    ?.label
                                ]
                              : "null";
                          const probNude =
                            item?._source?.rokn_abadi_classifier?.belly?.prob;
                          const bellyLabelPercent = `${
                            truncate(probNude, 2) || 0
                          }`;

                          const chestLabel =
                            item?._source?.rokn_abadi_classifier?.chest
                              ?.label != "faild" &&
                            item?._source?.rokn_abadi_classifier?.chest?.label
                              ? trans2?.["chest"] +
                                " " +
                                trans1?.[
                                  item?._source?.rokn_abadi_classifier?.chest
                                    ?.label
                                ]
                              : "null";
                          const chestProb =
                            item?._source?.rokn_abadi_classifier?.chest?.prob;
                          const chestProbPercent = `${
                            truncate(
                              item?._source?.rokn_abadi_classifier?.chest?.prob,
                              2
                            ) || 0
                          }`;

                          const handLabel =
                            item?._source?.rokn_abadi_classifier?.hand?.label !=
                              "faild" &&
                            item?._source?.rokn_abadi_classifier?.hand?.label
                              ? trans2?.["hand"] +
                                " " +
                                trans1?.[
                                  item?._source?.rokn_abadi_classifier?.hand
                                    ?.label
                                ]
                              : "null";
                          const handLabelPercent = `${
                            truncate(
                              item?._source?.rokn_abadi_classifier?.hand?.prob,
                              2
                            ) || 0
                          }`;

                          const armLabel =
                            item?._source?.rokn_abadi_classifier?.arm?.label !=
                              "faild" &&
                            item?._source?.rokn_abadi_classifier?.arm?.label
                              ? trans2?.["arm"] +
                                " " +
                                trans1?.[
                                  item?._source?.rokn_abadi_classifier?.arm
                                    ?.label
                                ]
                              : "null";
                          const armLabelPercent = `${
                            truncate(
                              item?._source?.rokn_abadi_classifier?.arm?.prob,
                              2
                            ) || 0
                          }`;

                          const legLabel =
                            item?._source?.rokn_abadi_classifier?.leg?.label !=
                              "faild" &&
                            item?._source?.rokn_abadi_classifier?.leg?.label
                              ? trans2?.["leg"] +
                                " " +
                                trans1?.[
                                  item?._source?.rokn_abadi_classifier?.leg
                                    ?.label
                                ]
                              : "null";
                          const legLabelPercent = `${
                            truncate(
                              item?._source?.rokn_abadi_classifier?.leg?.prob,
                              2
                            ) || 0
                          }`;

                          const thighLabel =
                            item?._source?.rokn_abadi_classifier?.thigh
                              ?.label != "faild" &&
                            item?._source?.rokn_abadi_classifier?.thigh?.label
                              ? trans2?.["thigh"] +
                                " " +
                                trans1?.[
                                  item?._source?.rokn_abadi_classifier?.thigh
                                    ?.label
                                ]
                              : "null";
                          const thighLabelPercent = `${
                            truncate(
                              item?._source?.rokn_abadi_classifier?.thigh?.prob,
                              2
                            ) || 0
                          }`;

                          const sangshoor_shinLabel =
                            item?._source?.rokn_abadi_classifier?.sangshoor_shin
                              ?.label != "faild" &&
                            item?._source?.rokn_abadi_classifier?.sangshoor_shin
                              ?.label
                              ? trans2?.["sangshoor_shin"] +
                                " " +
                                trans3?.[
                                  item?._source?.rokn_abadi_classifier
                                    ?.sangshoor_shin?.label
                                ]
                              : "null";
                          const sangshoor_shinLabelPercent = `${
                            truncate(
                              item?._source?.rokn_abadi_classifier
                                ?.sangshoor_shin?.prob,
                              2
                            ) || 0
                          }`;

                          const sangshoor_thighLabel =
                            item?._source?.rokn_abadi_classifier
                              ?.sangshoor_thigh?.label != "faild" &&
                            item?._source?.rokn_abadi_classifier
                              ?.sangshoor_thigh?.label
                              ? trans2?.["sangshoor_thigh"] +
                                " " +
                                trans3?.[
                                  item?._source?.rokn_abadi_classifier
                                    ?.sangshoor_thigh?.label
                                ]
                              : "null";
                          const sangshoor_thighLabelPercent = `${
                            truncate(
                              item?._source?.rokn_abadi_classifier
                                ?.sangshoor_thigh?.prob,
                              2
                            ) || 0
                          }`;

                          return (
                            <MotionGridItem
                              key={item._id}
                              colSpan={3}
                              borderColor={"gray.200"}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.5 }}
                            >
                              <Card
                                borderWidth="1px"
                                borderColor={"gray.300"}
                                borderRadius="22px"
                                overflow="hidden"
                                variant={"outline"}
                                mb={5}
                                _hover={{
                                  shadow: "md",
                                  transform: "translateY(-6px) scale(1.02)",
                                  cursor: "pointer",
                                }}
                                transition={"transform 0.1s ease-in-out"}
                              >
                                <CardHeader
                                  bg="gray.50"
                                  borderBottom="1px solid"
                                  borderColor={borderColor}
                                  p={2}
                                >
                                  <HStack
                                    spacing={4}
                                    w={"100%"}
                                    justifyContent={"space-between"}
                                  >
                                    {/* <Text fontSize="md" fontWeight="bold">شناسه:</Text> */}
                                    <Tooltip label="شناسه تطبیق">
                                      <HStack>
                                        <FiHash />
                                        <Text
                                          fontWeight="semibold"
                                          whiteSpace={"wrap"}
                                          overflowWrap={"break-word"}
                                          w={"80px"}
                                          fontSize={"12px"}
                                          textAlign={"start"}
                                        >
                                          {
                                            item?._source?.best_match
                                              ?.identity_id
                                          }
                                        </Text>
                                      </HStack>
                                    </Tooltip>
                                    <VStack
                                      alignItems={"center"}
                                      justifyContent={"center"}
                                      gap={0}
                                    >
                                      <Tooltip
                                        label={item?._source?.best_match?.conf}
                                        cursor={"pointer"}
                                      >
                                        <ScoreCircles
                                          score={
                                            item?._source?.best_match?.conf
                                          }
                                        />
                                      </Tooltip>
                                      {/* <Text fontSize={"xs"}>
                                        {item?._source?.best_match?.conf?.toFixed(
                                          5
                                        )}
                                      </Text> */}
                                    </VStack>
                                  </HStack>
                                </CardHeader>

                                <CardBody>
                                  {/* Image Section */}
                                  <VStack
                                    spacing={4}
                                    mb={4}
                                    align="center"
                                    w={"100%"}
                                    justifyContent={"center"}
                                    position={"relative"}
                                  >
                                    <HStack
                                      spacing={4}
                                      mb={"0px"}
                                      align="center"
                                      w={"100%"}
                                      justifyContent={"center"}
                                      position={"relative"}
                                    >
                                      <Image
                                        borderRadius="md"
                                        cursor="pointer"
                                        boxSize="100px"
                                        src={
                                          item?._source?.face_url?.startsWith(
                                            "http"
                                          )
                                            ? item?._source?.face_url
                                            : getConfig()?.CDN_BASE_URL +
                                              item?._source?.face_url
                                        }
                                        onClick={() =>
                                          handleImageClick(
                                            item?._source?.body_url
                                          )
                                        }
                                        // smsList={Object?.values(
                                        //   smsStatus?.[item?.id] || []
                                        // )}
                                      />

                                      <Box position="relative" role="group">
                                        <SafeImage
                                          src={item?._source?.best_match?.url}
                                          alt={item.name}
                                          key={item.id}
                                          onClick={() =>
                                            handleImageClick(
                                              item?._source?.best_match?.url
                                            )
                                          }
                                          transform={
                                            rotations[item._id]
                                              ? "rotate(180deg)"
                                              : "rotate(0deg)"
                                          }
                                          transition="transform 0.5s ease"
                                          boxSize="100px"
                                          cursor="pointer"
                                          borderRadius="md"
                                        />
                                        <IconButton
                                          icon={<FaRotate />}
                                          position="absolute"
                                          top="0"
                                          left="0"
                                          size="sm"
                                          aria-label="Rotate"
                                          variant="ghost"
                                          onClick={() => handleRotate(item._id)}
                                        />
                                        {/* <IconButton display={'none'} _groupHover={{display:'block'}}  position="absolute" icon={<IoAdd/>} top="0"
                                          right="0"
                                          size="sm"/> */}
                                      </Box>
                                    </HStack>
                                  </VStack>
                                  <VStack align="start" spacing={2} mb={4}>
                                    <HStack
                                      w={"100%"}
                                      justifyContent={"space-between"}
                                    >
                                      <Text fontWeight="bold">
                                        ویژگی‌های فردی
                                      </Text>
                                    </HStack>
                                    <Divider />
                                    {item?._source?.gender2_class && (
                                      <HStack
                                        spacing={2}
                                        justifyContent={"space-between"}
                                        w={"100%"}
                                      >
                                        <HStack
                                          w={"100%"}
                                          alignItems={"center"}
                                        >
                                          <BsGenderAmbiguous
                                            fontSize={"20px"}
                                          />
                                          <Text
                                            fontSize="sm"
                                            fontWeight="bold"
                                            color={
                                              item?._source?.gender_class !==
                                              item?._source?.gender2_class
                                                ? item?._source?.body_conf <
                                                  item?._source?.gender2_conf
                                                  ? "blue.500"
                                                  : "red.500"
                                                : "gray.800"
                                            }
                                            textAlign={"start"}
                                          >
                                            {item?._source?.gender2_class} (
                                            {item?._source?.gender2_conf?.toFixed(
                                              3
                                            )}
                                            )
                                          </Text>
                                        </HStack>
                                        {item?._source?.hijab2_class != " " && (
                                          <>
                                            <Divider orientation="vertical" />
                                            <HStack
                                              alignItems={"center"}
                                              w={"100%"}
                                            >
                                              <FaChildDress fontSize={"20px"} />
                                              <Text
                                                fontSize="sm"
                                                fontWeight="bold"
                                                color={
                                                  !item?._source?.hijab_class
                                                    ? item?._source
                                                        ?.gender_class !==
                                                      item?._source
                                                        ?.gender2_class
                                                      ? item?._source
                                                          ?.body_conf <
                                                        item?._source
                                                          ?.gender2_conf
                                                        ? "blue.500"
                                                        : "red.500"
                                                      : "gray.800"
                                                    : item?._source
                                                        ?.hijab_class !==
                                                      item?._source
                                                        ?.hijab2_class
                                                    ? item?._source?.body_conf <
                                                      item?._source?.hijab2_conf
                                                      ? "blue.500"
                                                      : "red.500"
                                                    : "gray.800"
                                                }
                                                textAlign={"start"}
                                              >
                                                {item?._source?.hijab2_class} (
                                                {item?._source?.hijab2_conf?.toFixed(
                                                  3
                                                )}
                                                )
                                              </Text>
                                            </HStack>
                                          </>
                                        )}
                                      </HStack>
                                    )}

                                    {item?._source?.rokn_abadi_age && (
                                      <HStack
                                        spacing={2}
                                        justifyContent={"space-between"}
                                        alignItems={"center"}
                                        w={"100%"}
                                      >
                                        <HStack w={"100%"} alignItems={"start"}>
                                          <GiAges fontSize={"20px"} />
                                          <Text
                                            fontSize="sm"
                                            fontWeight="bold"
                                            color={"blue.500"}
                                          >
                                            سن (
                                            {item?._source?.rokn_abadi_age
                                              ?.age == 0
                                              ? "نامعلوم"
                                              : Math.trunc(
                                                  item?._source?.rokn_abadi_age
                                                    ?.age
                                                )}
                                            )
                                            {getAgeLabelReason(
                                              item?._source?.rokn_abadi_age?.age
                                            )}
                                          </Text>
                                        </HStack>
                                      </HStack>
                                    )}
                                  </VStack>
                                  <VStack
                                    align="start"
                                    spacing={1}
                                    fontSize="sm"
                                    color="gray.700"
                                    mb={4}
                                  >
                                    <HStack
                                      w={"100%"}
                                      justifyContent={"space-between"}
                                    >
                                      <Text w={"100%"} textAlign={"start"}>
                                        شناسه ترک:
                                      </Text>
                                      <Text
                                        fontWeight="bold"
                                        w={"100%"}
                                        textAlign={"start"}
                                      >
                                        {convertToPersianNumber(
                                          item?._source?.track_id
                                        )}
                                      </Text>
                                    </HStack>
                                    <HStack
                                      w={"100%"}
                                      justifyContent={"space-between"}
                                    >
                                      <Text w="100%" textAlign={"start"}>
                                        شناسه هویت:
                                      </Text>
                                      <Text
                                        fontWeight="bold"
                                        w={"100%"}
                                        textAlign={"start"}
                                        whiteSpace={"wrap"}
                                        wordBreak={"break-word"}
                                      >
                                        {convertToPersianNumber(
                                          _.replace(
                                            _.last(
                                              _.split(
                                                item?._source?.face_url,
                                                "/"
                                              )
                                            ),
                                            /\.jpg$/,
                                            ""
                                          )
                                        ).slice(0, 12)}
                                      </Text>
                                    </HStack>
                                    <HStack
                                      w={"100%"}
                                      justifyContent={"space-between"}
                                    >
                                      <Text w="100%" textAlign={"start"}>
                                        شناسه یکتا:
                                      </Text>
                                      <Text
                                        fontWeight="bold"
                                        w={"100%"}
                                        textAlign={"start"}
                                        color={
                                          item?._source?.temp_similar_to ===
                                          item?._source?.temp_unique_id
                                            ? "blue.600"
                                            : undefined
                                        }
                                      >
                                        {item?._source?.temp_unique_id &&
                                          item?._source?.temp_unique_id
                                            ?.toString()
                                            ?.slice(0, 15)}
                                      </Text>
                                    </HStack>
                                    <HStack
                                      w={"100%"}
                                      justifyContent={"space-between"}
                                    >
                                      <Text w={"100%"} textAlign={"start"}>
                                        مشابه به:
                                      </Text>
                                      <Text
                                        fontWeight="bold"
                                        w={"100%"}
                                        textAlign={"start"}
                                        color={
                                          item?._source?.temp_similar_to ===
                                          item?._source?.temp_unique_id
                                            ? "blue.600"
                                            : undefined
                                        }
                                      >
                                        {item?._source?.temp_unique_id &&
                                          item?._source?.temp_similar_to
                                            ?.toString()
                                            ?.slice(0, 15)}
                                      </Text>
                                    </HStack>
                                  </VStack>

                                  {item?._source?.gender2_class != "مرد" &&
                                    getAgeLabel(
                                      item?._source?.rokn_abadi_age?.age
                                    ) && (
                                      <Box
                                        w={"100%"}
                                        h={"100%"}
                                        border={"1px"}
                                        borderColor={"gray.400"}
                                        borderRadius={"20px"}
                                        padding={"10px"}
                                      >
                                        <Text
                                          fontWeight="semibold"
                                          fontSize="md"
                                          color={"black"}
                                          w={"100%"}
                                          borderBottom="1px solid"
                                          borderColor={"gray.200"}
                                          mb={2}
                                        >
                                          classifier nudity
                                        </Text>

                                        <Box
                                          as={VStack}
                                          w={"100%"}
                                          alignItems={"start"}
                                          mb={3}
                                        >
                                          <Text fontWeight={"bold"}>
                                            پایین تنه چسبان:
                                          </Text>
                                          <Badge
                                            colorScheme="blue"
                                            px={3}
                                            py={1}
                                            borderRadius="full"
                                            fontSize="xs"
                                            shadow={"sm"}
                                            variant="subtle"
                                            _hover={{
                                              transform: "scale(1.05)",
                                              transition: "0.2s",
                                            }}
                                          >
                                            {item?._source?.nudity
                                              ?.skiny_lower_body?.label
                                              ? transNudity?.[
                                                  item?._source?.nudity
                                                    ?.skiny_lower_body?.label
                                                ] + ":    " ||
                                                "برچسبی موجود نیست"
                                              : "برچسبی موجود نیست"}
                                            {item?._source?.nudity?.skiny_lower_body?.prob?.toFixed(
                                              2
                                            )}
                                          </Badge>
                                        </Box>
                                        <Box
                                          as={VStack}
                                          w={"100%"}
                                          alignItems={"start"}
                                        >
                                          <Text fontWeight={"bold"}>
                                            بالا تنه چسبان:
                                          </Text>
                                          <Badge
                                            colorScheme="blue"
                                            px={3}
                                            py={1}
                                            borderRadius="full"
                                            fontSize="xs"
                                            shadow={"sm"}
                                            variant="subtle"
                                            _hover={{
                                              transform: "scale(1.05)",
                                              transition: "0.2s",
                                            }}
                                          >
                                            {item?._source?.nudity
                                              ?.skiny_upper_body?.label
                                              ? transNudity?.[
                                                  item?._source?.nudity
                                                    ?.skiny_upper_body?.label
                                                ] + ":    " ||
                                                "برچسبی موجود نیست"
                                              : "برچسبی موجود نیست"}
                                            {item?._source?.nudity?.skiny_upper_body?.prob?.toFixed(
                                              2
                                            )}
                                          </Badge>
                                        </Box>
                                      </Box>
                                    )}

                                  {item?._source?.gender2_class != "مرد" &&
                                    getAgeLabel(
                                      item?._source?.rokn_abadi_age?.age
                                    ) && (
                                      <VStack
                                        mt={"10px"}
                                        align="start"
                                        borderRadius="20px"
                                        w="100%"
                                        spacing={2}
                                        background="white"
                                        sx={{
                                          backdropFilter: "blur(28px)",
                                          WebkitBackdropFilter: "blur(8px)",
                                        }}
                                        border={"1px"}
                                        borderColor={"gray.400"}
                                        padding={"10px"}
                                        boxShadow="inset 0 1px 0 rgba(255, 255, 255, 0.2)"
                                        h={"100%"}
                                      >
                                        <Text
                                          fontWeight="semibold"
                                          fontSize="md"
                                          color={"black"}
                                          w={"100%"}
                                          borderBottom="1px solid"
                                          borderColor={borderColor}
                                        >
                                          برچسب classifier
                                        </Text>

                                        <Wrap>
                                          {bellyLabel != "null" && (
                                            <VStack alignItems={"start"}>
                                              {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                              <Badge
                                                colorScheme="blue"
                                                px={3}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                shadow={"sm"}
                                                variant="subtle"
                                                _hover={{
                                                  transform: "scale(1.05)",
                                                  transition: "0.2s",
                                                }}
                                              >
                                                {bellyLabel}:{" "}
                                                {bellyLabelPercent}
                                              </Badge>
                                            </VStack>
                                          )}
                                          {chestLabel != "null" && (
                                            <VStack alignItems={"start"}>
                                              {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                              <Badge
                                                colorScheme="blue"
                                                px={3}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                shadow={"sm"}
                                                variant="subtle"
                                                _hover={{
                                                  transform: "scale(1.05)",
                                                  transition: "0.2s",
                                                }}
                                              >
                                                {chestLabel}: {chestProbPercent}
                                              </Badge>
                                            </VStack>
                                          )}
                                          {handLabel != "null" && (
                                            <VStack alignItems={"start"}>
                                              {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                              <Badge
                                                colorScheme="blue"
                                                px={3}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                shadow={"sm"}
                                                variant="subtle"
                                                _hover={{
                                                  transform: "scale(1.05)",
                                                  transition: "0.2s",
                                                }}
                                              >
                                                {handLabel}: {handLabelPercent}
                                              </Badge>
                                            </VStack>
                                          )}
                                          {armLabel != "null" && (
                                            <VStack alignItems={"start"}>
                                              {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                              <Badge
                                                colorScheme="blue"
                                                px={3}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                shadow={"sm"}
                                                variant="subtle"
                                                _hover={{
                                                  transform: "scale(1.05)",
                                                  transition: "0.2s",
                                                }}
                                              >
                                                {armLabel}: {armLabelPercent}
                                              </Badge>
                                            </VStack>
                                          )}
                                          {legLabel != "null" && (
                                            <VStack alignItems={"start"}>
                                              {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                              <Badge
                                                colorScheme="blue"
                                                px={3}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                shadow={"sm"}
                                                variant="subtle"
                                                _hover={{
                                                  transform: "scale(1.05)",
                                                  transition: "0.2s",
                                                }}
                                              >
                                                {legLabel}: {legLabelPercent}
                                              </Badge>
                                            </VStack>
                                          )}
                                          {thighLabel != "null" && (
                                            <VStack alignItems={"start"}>
                                              {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                              <Badge
                                                colorScheme="blue"
                                                px={3}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                shadow={"sm"}
                                                variant="subtle"
                                                _hover={{
                                                  transform: "scale(1.05)",
                                                  transition: "0.2s",
                                                }}
                                              >
                                                {thighLabel}:{" "}
                                                {thighLabelPercent}
                                              </Badge>
                                            </VStack>
                                          )}

                                          {sangshoor_shinLabel != "null" && (
                                            <VStack alignItems={"start"}>
                                              {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                              <Badge
                                                colorScheme="blue"
                                                px={3}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                shadow={"sm"}
                                                variant="subtle"
                                                _hover={{
                                                  transform: "scale(1.05)",
                                                  transition: "0.2s",
                                                }}
                                              >
                                                {sangshoor_shinLabel}:{" "}
                                                {sangshoor_shinLabelPercent}
                                              </Badge>
                                            </VStack>
                                          )}

                                          {sangshoor_thighLabel != "null" && (
                                            <VStack alignItems={"start"}>
                                              {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                              <Badge
                                                colorScheme="blue"
                                                px={3}
                                                py={1}
                                                borderRadius="full"
                                                fontSize="xs"
                                                shadow={"sm"}
                                                variant="subtle"
                                                _hover={{
                                                  transform: "scale(1.05)",
                                                  transition: "0.2s",
                                                }}
                                              >
                                                {sangshoor_thighLabel}:{" "}
                                                {sangshoor_thighLabelPercent}
                                              </Badge>
                                            </VStack>
                                          )}
                                        </Wrap>
                                      </VStack>
                                    )}
                                  {Object.keys(smsStatus || [])?.includes(
                                    item?._id
                                  ) && (
                                    <Stack position={"relative"} w={"100%"}>
                                      <Box
                                        h="35px"
                                        w="100%"
                                        background={
                                          Object.keys(
                                            smsStatus || []
                                          )?.includes(item?._id)
                                            ? "#FF0000"
                                            : "rgba(43, 88, 27, 0.73)"
                                        }
                                        backdropFilter="blur(6.2px)"
                                        position="absolute"
                                        top="3px"
                                        borderRadius="10px"
                                        borderTop="1px"
                                        borderColor="white"
                                        shadow="md"
                                        animation={`${wave} 1.4s ease-in-out infinite`}
                                        transformOrigin="center"
                                      />
                                      <HStack
                                        h="38px"
                                        w={"100%"}
                                        justifyContent={"space-between"}
                                        alignItems={"center"}
                                        px={"10px"}
                                      >
                                        <HStack>
                                          <HStack>
                                            <Icon
                                              as={BiMessageSquareCheck}
                                              color={"white"}
                                              fontSize={"20px"}
                                              zIndex={999}
                                            />
                                          </HStack>
                                          <Text color={"white"} zIndex={999}>
                                            ارسال پیامک
                                          </Text>
                                        </HStack>
                                        <Icon
                                          onClick={(e) => {
                                            setSmsDetails(item);
                                            onOpenDetailsSms();
                                          }}
                                          as={AiOutlineQuestion}
                                          color={"white"}
                                          fontSize={"15px"}
                                          zIndex={999}
                                        />
                                      </HStack>
                                    </Stack>
                                  )}
                                </CardBody>
                                <Divider />
                                <CardFooter py={0}>
                                  <HStack
                                    w={"100%"}
                                    alignItems={"end"}
                                    justify="center"
                                    py={2}
                                    px={1}
                                  >
                                    <Text fontSize="xs" fontWeight={"bold"}>
                                      {convertToPersianNumber(
                                        moment(
                                          item?._source?.created_at
                                        ).format("jYYYY/jM/jD-HH:mm:ss")
                                      )}
                                    </Text>
                                  </HStack>
                                </CardFooter>
                              </Card>
                            </MotionGridItem>
                          );
                        })}
                      </AnimatePresence>
                    </Grid>
                  )}
                </VStack>
              </Tabs>
            </GridItem>
            <GridItem w="100%" colSpan={7}>
              <HStack justifyContent={"space-between"} w={"100%"}>
                <HStack gap={0}>
                  {province && (
                    <HStack gap={0}>
                      <Badge fontSize={"15px"} colorScheme="blue">
                        {province}
                      </Badge>
                      <Text>-</Text>
                    </HStack>
                  )}
                  {city && (
                    <HStack gap={0}>
                      <Badge fontSize={"15px"} colorScheme="blue">
                        {city}
                      </Badge>
                      <Text>-</Text>
                    </HStack>
                  )}
                  {leader_group?.label && (
                    <HStack gap={0}>
                      <Badge fontSize={"15px"} colorScheme="blue">
                        {leader_group?.label}
                      </Badge>
                      <Text>-</Text>
                    </HStack>
                  )}
                  {name_1 && (
                    <HStack gap={0}>
                      <Badge fontSize={"15px"} colorScheme="blue">
                        {name_1}
                      </Badge>
                    </HStack>
                  )}
                </HStack>
                <HStack>
                  {dataCameraStream2?.total && (
                    <HStack>
                      <Text fontWeight={"bold"} fontSize={"15px"}>
                        تعداد دوربین انتخاب شده:
                      </Text>
                      <Text fontWeight={"bold"}>
                        {filters?.camera_selected ? "1" : "0"}
                      </Text>
                      <Text>-</Text>
                      <Text fontWeight={"bold"} fontSize={"15px"}>
                        تعداد کل دوربین ها:
                      </Text>
                      <Text fontWeight={"bold"}>
                        {dataCameraStream2?.total || ""}
                      </Text>
                    </HStack>
                  )}
                  <Tooltip label="رفرش لیست دوربین ها">
                    <IconButton
                      icon={<IoRefresh />}
                      backgroundColor={"#2d3549"}
                      onClick={(e) => {
                        setFirstFetching(true);
                        mutate2();
                        mutate();
                      }}
                      color={"white"}
                    />
                  </Tooltip>
                  <Tooltip label="پاسخ فیلتر">
                    <IconButton
                      icon={<CiBoxList fontSize={"20px"} />}
                      onClick={onOpenResult}
                      backgroundColor={"#2d3549"}
                      color={"white"}
                      variant={"outline"}
                    />
                  </Tooltip>
                  <Tooltip label="فیلتر">
                    <IconButton
                      icon={<AiOutlineFilter fontSize={"20px"} />}
                      onClick={onOpenFilter}
                      backgroundColor={"#2d3549"}
                      color={"white"}
                    />
                  </Tooltip>
                </HStack>
              </HStack>
              <VStack
                w={"100%"}
                h={"calc(100vh - 55px)"}
                spacing={0}
                alignItems={"stretch"}
              >
                {dataCameraStream?.data?.length > 0 ? (
                  <Box
                    flex="1"
                    overflowY="auto"
                    as={VStack}
                    justifyContent="space-between"
                    w="100%"
                    spacing={4}
                    pb={"60px"}
                  >
                    {/* Main Selected Camera View */}
                    <Resizable
                      defaultSize={{
                        width: window.innerWidth > 1600 ? "600px" : "90%",
                      }}
                      minWidth={320}
                      style={{
                        borderBottom: "5px double #CBD5E0",
                        zIndex: "999",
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
                      <Box
                        overflow="hidden"
                        bg="white"
                        borderWidth="1px"
                        borderColor="gray.200"
                        borderRadius="15px"
                        boxShadow="sm"
                        w={"100%"}
                      >
                        <Player
                          width={window.innerWidth > 1600 ? "100%" : "100%"}
                          src={
                            dataCameraStream2?.data?.find?.(
                              (item) => item?.id == filters?.camera_selected
                            )?.hls_url
                          }
                          main={true}
                        />
                      </Box>
                    </Resizable>
                    {/* Camera Cards Grid */}
                    {isLoading ? (
                      <Spinner />
                    ) : (
                      <AnimatePresence>
                        <Grid
                          templateColumns={[
                            "1fr",
                            "repeat(2, 1fr)",
                            "repeat(3, 1fr)",
                          ]}
                          gap={2}
                          px={2}
                          w="100%"
                        >
                          {dataCameraStream?.data?.map((item) => (
                            <MotionStack
                              key={item?.id}
                              initial={{ opacity: 0, y: 120 }} //
                              animate={{ opacity: 1, y: 0.9 }}
                              exit={{ opacity: 0, y: -100 }}
                              transition={{ duration: 0.5 }}
                            >
                              <VStack
                                onClick={() =>
                                  setFilters({ camera_selected: item?.id })
                                }
                                spacing={2}
                                align="stretch"
                                borderWidth="1px"
                                borderColor={
                                  filters?.camera_selected == item?.id
                                    ? "blue.300"
                                    : "gray.300"
                                }
                                borderRadius="15px"
                                bg={
                                  filters?.camera_selected == item?.id
                                    ? "blue.200"
                                    : "white"
                                }
                                transition="all 0.2s"
                                _hover={{
                                  shadow: "md",
                                  transform: "translateY(-2px)",
                                  cursor: "pointer",
                                }}
                              >
                                <Box
                                  bg="white"
                                  borderColor="gray.200"
                                  borderRadius="15px"
                                  borderBottomRadius={0}
                                  boxShadow="sm"
                                  overflow="hidden"
                                >
                                  <Player src={item?.hls_url} width="100%" />
                                </Box>
                                <VStack
                                  align="start"
                                  spacing={0}
                                  px={2}
                                  gap={2}
                                  pb={2}
                                >
                                  <HStack
                                    justifyContent={"space-between"}
                                    w={"100%"}
                                    gap={0}
                                    px={"5px"}
                                  >
                                    <HStack w={"100%"} gap={0}>
                                      <Badge shadow={"sm"}>
                                        {item?.province}
                                      </Badge>
                                      <Text>-</Text>
                                      <Badge shadow={"sm"}>{item?.city}</Badge>
                                      <Text>-</Text>
                                      <Badge shadow={"sm"}>
                                        {item?.street?.label}
                                      </Badge>
                                      <Text>-</Text>
                                      <Badge shadow={"sm"}>
                                        {item?.leader_group?.label}
                                      </Badge>
                                    </HStack>

                                    <HStack color="gray.500" fontSize="sm">
                                      {filters?.camera_selected == item?.id && (
                                        <Icon
                                          as={IoCheckmarkDoneOutline}
                                          fontSize={"25px"}
                                          color={"blue"}
                                        />
                                      )}
                                      <ButtonGroup isAttached>
                                        <Tooltip label="نمایش مختصات">
                                          <IconButton
                                            size={"sm"}
                                            icon={<MdLocationOn />}
                                            onClick={(e) =>
                                              handleOpenMap(
                                                item?.lat || 50.861383,
                                                item?.lng || 34.61964
                                              )
                                            }
                                            shadow={"sm"}
                                          />
                                        </Tooltip>
                                        <Tooltip label="ارسال پیامک">
                                          <IconButton
                                            shadow={"sm"}
                                            size={"sm"}
                                            icon={<MdOutlineSms />}
                                            onClick={(e) => {
                                              setFilters({
                                                stream_selected: item?.id,
                                              });
                                              onOpenSms();
                                            }}
                                          />
                                        </Tooltip>
                                      </ButtonGroup>
                                    </HStack>

                                    <Text fontWeight={"bold"}>
                                      {item?.accessory_type ? `- ` : ""}
                                    </Text>
                                    {item?.kind == "1" || item?.kind == "2" ? (
                                      item?.accessory_icon ? (
                                        <Box
                                          dangerouslySetInnerHTML={{
                                            __html: item?.accessory_icon
                                              .replace(
                                                /width="[^"]*"/,
                                                `width="20px"`
                                              )
                                              .replace(
                                                /height="[^"]*"/,
                                                `height="20px"`
                                              ),
                                          }}
                                        />
                                      ) : (
                                        <svg
                                          fill="#000000"
                                          height="20px"
                                          width="20px"
                                          version="1.1"
                                          id="Layer_1"
                                          xmlns="http://www.w3.org/2000/svg"
                                          xmlns:xlink="http://www.w3.org/1999/xlink"
                                          viewBox="0 0 512 512"
                                          xml:space="preserve"
                                        >
                                          <g>
                                            <g>
                                              <path
                                                d="M365.157,0H146.843c-24.362,0-44.11,19.748-44.11,44.11V467.89c0,24.361,19.748,44.11,44.11,44.11h218.314
        c24.361,0,44.11-19.748,44.11-44.11V44.11C409.267,19.748,389.519,0,365.157,0z M136.051,44.627
        c0.001-5.951,4.612-11.308,10.562-11.308h218.773c5.95,0,10.561,5.358,10.561,11.308v34.227H136.051V44.627z M375.948,468.483
        c0,5.951-4.611,11.308-10.561,11.308H146.613c-5.95,0-10.561-5.358-10.561-11.308v-54.219h239.896V468.483z M375.948,380.946
        H136.052V112.174h239.896V380.946z"
                                              />
                                            </g>
                                          </g>
                                          <g>
                                            <g>
                                              <circle
                                                cx="256"
                                                cy="445.373"
                                                r="17.512"
                                              />
                                            </g>
                                          </g>
                                        </svg>
                                      )
                                    ) : (
                                      ""
                                    )}
                                  </HStack>
                                  <HStack
                                    w={"100%"}
                                    justifyContent={"space-between"}
                                    px={"5px"}
                                  >
                                    <Text
                                      color="gray.800"
                                      noOfLines={1}
                                      fontWeight={"bold"}
                                      fontSize={"md"}
                                    >
                                      {item?.name_1}
                                    </Text>
                                    <HStack>
                                      <Badge fontSize={"xs"} shadow={"sm"}>
                                        شناسه دوربین:{item?.id}
                                      </Badge>
                                    </HStack>
                                  </HStack>

                                  <HStack
                                    w={"100%"}
                                    justifyContent={"space-between"}
                                    px={"5px"}
                                  >
                                    <HStack>
                                      {item?.is_good ? (
                                        <Badge
                                          colorScheme="green"
                                          shadow={"sm"}
                                          borderRadius={"4px"}
                                        >
                                          مناسب
                                        </Badge>
                                      ) : (
                                        <Badge
                                          colorScheme="red"
                                          shadow={"sm"}
                                          borderRadius={"4px"}
                                        >
                                          نامناسب
                                        </Badge>
                                      )}
                                      {item?.explain?.label && (
                                        <Badge
                                          shadow={"sm"}
                                          borderRadius={"4px"}
                                        >
                                          {item?.explain?.label || ""}
                                        </Badge>
                                      )}
                                      <Badge
                                        shadow={"sm"}
                                        colorScheme={
                                          item?.is_stat_ok ? "green" : "red"
                                        }
                                        borderRadius={"4px"}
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
                                        borderRadius={"4px"}
                                      >
                                        hls
                                      </Badge>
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
                              </VStack>
                            </MotionStack>
                          ))}
                        </Grid>
                      </AnimatePresence>
                    )}
                  </Box>
                ) : (
                  !isLoading && (
                    <Center as={VStack}>
                      <BsCameraReels fontSize={"25px"} />
                      <Text fontWeight={"bold"} fontSize={"25px"}>
                        دوربینی یافت نشد!
                      </Text>
                    </Center>
                  )
                )}
                {/* Pagination */}
                <HStack w="100%" justify="center" mt={4}>
                  <Pagination
                    currentPage={filters?.page}
                    totalPages={Math.ceil(dataCameraStream?.total / 3)}
                    onPageChange={handlePageChange}
                    totalCount={dataCameraStream?.total}
                  />
                </HStack>
              </VStack>
            </GridItem>
          </Grid>
        </VStack>
      </HStack>

      <FilterCamerasDrawer
        isOpen={isOpenResult}
        onClose={onCloseResult}
        filters={filters}
        setFilters={setFilters}
        dataCameraStream={dataCameraStream2}
        isLoading={isLoading2}
        itemRefs={itemRefs}
      />

      <Modal isOpen={isOpenMap} onClose={onCloseMap}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody zIndex={99999999}>
            {coordinate && !getConfig()?.MAP_LINK ? (
              <MapWithAccordion clickedPosition={coordinate} />
            ) : (
              <MapWithAccordionOffline clickedPosition={coordinate} />
            )}
          </ModalBody>
        </ModalContent>
      </Modal>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} isCentered>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <Text>تصویر کامل</Text>
          </ModalHeader>
          <ModalBody padding={4}>
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              overflow="hidden"
              transition="transform 0.3s ease-in-out"
            >
              <Image
                src={imageSrc}
                alt="Fullscreen"
                maxWidth="100%"
                maxHeight="100%"
                objectFit="contain"
              />
            </Box>
          </ModalBody>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenDetailsSms} onClose={onCloseDetailsSms} size={"5xl"}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>لیست اعضا</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Wrap>
              {Object?.values(smsStatus?.[smsDetails?._id] || [])?.map((it) => (
                <WrapItem>
                  <Badge
                    colorScheme="blue"
                    whiteSpace={"normal"}
                    fontSize={"lg"}
                  >
                    {it}
                  </Badge>
                </WrapItem>
              ))}
            </Wrap>
          </ModalBody>

          <ModalFooter>
            <Button
              rightIcon={<IoOpenOutline />}
              onClick={(e) => window.open("/generals_sms", "_blank")}
            >
              تنظیمات
            </Button>
            <Button
              colorScheme="blue"
              variant={"outline"}
              mr={3}
              onClick={onCloseDetailsSms}
            >
              بستن
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <SmsModal
        onOpen={onOpenSms}
        onClose={onCloseSms}
        isOpen={isOpenSms}
        filters={filters}
        setFilters={setFilters}
      />
    </MainLayout>
  );
};

export default Main;
