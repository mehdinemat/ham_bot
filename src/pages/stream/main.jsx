import React, { useCallback, useEffect, useState } from "react";
import MainLayout from "../../components/ui/main-layout";
import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Checkbox,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Grid,
  GridItem,
  HStack,
  Icon,
  IconButton,
  Image,
  Input,
  InputGroup,
  InputRightElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Spinner,
  Stack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  Tooltip,
  UnorderedList,
  useBoolean,
  useColorModeValue,
  useDisclosure,
  VStack,
  Wrap,
} from "@chakra-ui/react";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import LoadingDots from "../../components/utils/LoadingDots";
import Zoom from "react-medium-image-zoom";
import Player from "../../components/players";
import useSWR from "swr";
import moment from "jalali-moment";
import convertToPersianNumber from "../../components/lib/convertPersianNumber";
import _, { map } from "lodash";
import {
  IoMenu,
  IoPerson,
  IoSearch,
  IoTime,
  IoTimeOutline,
} from "react-icons/io5";
import ScoreCircles from "../../components/scoreCircle";
import FilterDrawer from "../../components/FilterDrawer";
import StreamList from "../../components/ui/strem-list";
import Headerpages from "../../components/Headerpages";
import { FaDisplay, FaRotate } from "react-icons/fa6";
import Pagination from "../../components/Pagination2";
import { IoIosArrowForward } from "react-icons/io";
import { AiOutlineFilter } from "react-icons/ai";
import { MdLocationOn, MdOutlineVideoCameraFront } from "react-icons/md";
import { DebouncedInput } from "../../components/base/input";
import { getConfig } from "../../config";
import { motion, AnimatePresence } from "framer-motion";
import { FiHash } from "react-icons/fi";
import { BsGenderAmbiguous } from "react-icons/bs";
import { FaChildDress } from "react-icons/fa6";
import { CiPlay1, CiPause1, CiBoxList } from "react-icons/ci";
import SubLayout from "../../components/ui/sub-layout";
import NoFaceRecognition from "../../components/ui/NoFaceRecognition";
import { Resizable } from "re-resizable";
import SafeImage from "../../components/utils/SafeImage";
import { useLocation } from "react-router-dom";
import MapWithAccordion from "../../components/ui/MapWithAccordion";

const MotionGridItem = motion(GridItem); // تبدیل به Motion component

const processDic = {
  preparing: ["در حال پردازش", "yellow"],
  stopped: ["متوقف شده", "red"],
  stopping: ["درحال توقف", "orange"],
  starting: ["در حال اجرا شدن", "green"],
  running: ["درحال اجرا", "green"],
  failed: ["خطا", "red"],
};

const classifierList = [
  "fajr_tak_zan_mu",
  "fajr_tak_zan_dast",
  "fajr_tak_zan_gardan",
  "fajr_tak_zan_raan",
  "fajr_tak_zan_sharmgah",
  "fajr_tak_zan_shekam",
];

const trans1 = {
  "covered": "پوشیده",
  "nude": "عریان کامل",
  "semi_nude": "عریان ناقص",
  "hide": "نامعلوم",
}

const trans2 = {
  "belly": "شکم",
  "chest": "سینه",
  "leg": "پا",
  "thigh": "ران",
  "hand": "دست آرنج",
  "arm": "دست بازو",
}


const transNudity = { nude: "عریان", covered: "پوشیده", hide: "نامعلوم", loose: 'غیر چسبان', skiny: 'چسبان' };

const truncate = (num, decimals) =>
  Math.trunc(num * 10 ** decimals) / 10 ** decimals;

const Main = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState("");
  const [firstFetching, setFirstFetching] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false); // Track image loading state
  const [rotations, setRotations] = useState({});
  const [flag, setFlag] = useBoolean();
  const [mounted, setMounted] = useState(false);
  const [isStreaming, setStreaming] = useState(false);
  const [kind, setKind] = useState(false);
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
  const [coordinate, setCoordinate] = useState({
    lat: 50.861383,
    lng: 34.61964,
  });

  const {
    onOpen: onOpenFilter,
    isOpen: isOpenFilter,
    onClose: onCloseFilter,
  } = useDisclosure();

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
  });

  const { data: dataStream, isLoading: isLoadingStream } = useSWR(
    `/v2/stream/live?stream_id=${filters?.camera_selected}&unique=${filters?.unique || "false"
    }${filters?.surface && `&surface=${filters?.surface}`}${filters?.fscore && `&fscore=${filters?.fscore}`
    }${filters?.gender && `&gender=${filters?.gender?.toString()}`}${filters?.hijab && `&hijab=${filters?.hijab?.toString()}`
    }${filters?.nudities && `&nudities=${filters?.nudities?.toString()}`}${filters?.classifier && `&classifier=${filters?.classifier?.toString()}`
    }`,
    null,
    { refreshInterval: !flag ? 1000 : false }
  );

  const {
    data: dataCameraStream,
    isLoading,
    mutate,
  } = useSWR(
    `/v2/stream/?is_streaming=1&kind=${filters?.kind}&leader_group_id=${filters?.leader_group_id
    }&limit=3&page=${filters?.page}${filters?.status && `&status=${filters?.status}`
    }${filters?.online && `&online=${filters?.online}`}`,
    null,
    {
      onSuccess: (data) => {
        if (!filters?.camera_selected) {
          setFilters({ camera_selected: data?.data?.[0]?.id });
        }
      },
      refreshInterval: 2000,
      revalidateIfStale: false,
      revalidateOnFocus: false,
    }
  );
  const {
    data: dataCameraStream2,
    isLoading: isLoading2,
    mutate: mutate2,
  } = useSWR(
    `/v2/stream/?is_streaming=1&kind=${filters?.kind}&leader_group_id=${filters?.leader_group_id
    }&search_param=${filters?.search || ""}${filters?.status && `&status=${filters?.status}`
    }${filters?.online && `&online=${filters?.online}`}&limit=400`,
    null,
    { refreshInterval: false, revalidateOnFocus: false }
  );

  const { data: dataCamera, mutate: mutateStream } = useSWR(
    `/v2/stream/${localStorage.getItem("live_stream")}`
  );

  const {
    data: dataGroup,
    isLoading: isLoadingGroup,
    mutate: mutateGroup,
  } = useSWR(
    `/v2/stream/camera_groups?group_type=${filters?.kind?.length > 1
      ? ""
      : filters?.kind == "1"
        ? "mardomi"
        : "sabet"
    }`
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
    setIsImageLoaded(false); // Reset loading state for new image
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleImageLoad = () => {
    setIsImageLoaded(true); // Set to true once the image has loaded
  };

  const handlePageChange = (e) => {
    setFilters({ page: e });
  };
  const handlePageChange2 = (e) => {
    setFilters({ page_stream: e });
  };

  useEffect(() => {
    if (dataCameraStream?.data && !firstFetching) {
      setFirstFetching(true);
      setFilters({ camera_selected: dataCameraStream?.data?.[0]?.id });
    }
  }, [dataCameraStream?.data]);

  useEffect(() => {
    setFirstFetching(false)
  }, [filters?.page])

  // useEffect(() => {
  //   setFilters({ page: Math.ceil(filters?.number_camera / 3) || 1 });
  // }, [filters?.camera_selected]);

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

  // useEffect(() => {
  //   setFilters({
  //     camera_selected: dataCameraStream?.data?.[0]?.id,
  //     number_camera: 1,
  //   });
  // }, [dataCameraStream?.data]);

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
      setFilters(JSON.parse(savedFilters));
    }
  }, []);

  useEffect(() => {
    if (filters) {
      localStorage.setItem("camera_filters", JSON.stringify(filters));
    }
  }, [filters]);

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
              {/* <HStack w={'100%'} alignItems={'center'} justifyContent={'start'} mb={'20px'} >
                <IconButton icon={<IoIosArrowForward />} fontSize={'20px'} onClick={e => setFilters({ menu: !filters?.menu })} />

                <Text fontWeight={'bold'}>تصاویر شناسایی شده</Text>
              </HStack> */}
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
                      {/* {
                        filters?.menu ? <IconButton icon={<IoIosArrowForward />} fontSize={'20px'} onClick={e => setFilters({ menu: !filters?.menu })} /> : <IconButton icon={<IoMenu />} onClick={e => setFilters({ menu: !filters?.menu })} fontSize={'20px'} />
                      } */}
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
                          backgroundColor: "#0F172A",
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
                          backgroundColor: "#0F172A",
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
                            (item?._source?.rokn_abadi_classifier?.belly?.label != 'faild' && item?._source?.rokn_abadi_classifier?.belly?.label) ? trans2?.['belly'] + ' ' + trans1?.[item?._source?.rokn_abadi_classifier?.belly?.label] : 'null'
                          const probNude =
                            item?._source?.rokn_abadi_classifier?.belly
                              ?.prob_nude;
                          const bellyLabelPercent = `${bellyLabel === "شکم پوشیده"
                            ? truncate(1 - probNude, 2)
                            : truncate(probNude, 2)
                            }`;

                          const chestLabel =
                            (item?._source?.rokn_abadi_classifier?.chest?.label != 'faild' && item?._source?.rokn_abadi_classifier?.chest?.label) ? trans2?.['chest'] + ' ' + trans1?.[item?._source?.rokn_abadi_classifier?.chest?.label] : 'null'
                          const chestProb =
                            item?._source?.rokn_abadi_classifier?.chest?.prob;
                          const chestProbPercent = `${truncate(
                            item?._source?.rokn_abadi_classifier?.chest?.prob,
                            2
                          ) || 0}`;

                          const handLabel =
                            (item?._source?.rokn_abadi_classifier?.hand?.label != 'faild' && item?._source?.rokn_abadi_classifier?.hand?.label) ? trans2?.['hand'] + ' ' + trans1?.[item?._source?.rokn_abadi_classifier?.hand?.label] : 'null'
                          const handLabelPercent = `${truncate(
                            item?._source?.rokn_abadi_classifier?.hand?.prob,
                            2
                          ) || 0}`;

                          const armLabel =
                            (item?._source?.rokn_abadi_classifier?.arm?.label != 'faild' && item?._source?.rokn_abadi_classifier?.arm?.label) ? trans2?.['arm'] + ' ' + trans1?.[item?._source?.rokn_abadi_classifier?.arm?.label] : 'null'
                          const armLabelPercent = `${truncate(
                            item?._source?.rokn_abadi_classifier?.arm?.prob,
                            2
                          ) || 0}`;

                          const legLabel =
                            (item?._source?.rokn_abadi_classifier?.leg?.label != 'faild' && item?._source?.rokn_abadi_classifier?.leg?.label) ? trans2?.['leg'] + ' ' + trans1?.[item?._source?.rokn_abadi_classifier?.leg?.label] : 'null'
                          const legLabelPercent = `${truncate(
                            item?._source?.rokn_abadi_classifier?.leg?.prob,
                            2
                          ) || 0}`;

                          const thighLabel =
                            (item?._source?.rokn_abadi_classifier?.thigh?.label != 'faild' && item?._source?.rokn_abadi_classifier?.thigh?.label) ? trans2?.['thigh'] + ' ' + trans1?.[item?._source?.rokn_abadi_classifier?.thigh?.label] : 'null'
                          const thighLabelPercent = `${truncate(
                            item?._source?.rokn_abadi_classifier?.thigh?.prob,
                            2
                          ) || 0}`;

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
                                borderRadius="lg"
                                overflow="hidden"
                                shadow="md"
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
                                  py={2}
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
                                      <Text fontSize={"xs"}>
                                        {item?._source?.best_match?.conf?.toFixed(
                                          5
                                        )}
                                      </Text>
                                    </VStack>
                                  </HStack>
                                </CardHeader>

                                <CardBody>
                                  {/* Image Section */}
                                  <HStack
                                    spacing={4}
                                    mb={4}
                                    align="center"
                                    w={"100%"}
                                    justifyContent={"center"}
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
                                    />
                                    <Box position="relative">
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
                                    </Box>
                                  </HStack>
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
                                        <HStack w={"100%"} alignItems={"start"}>
                                          <BsGenderAmbiguous />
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
                                              alignItems={"start"}
                                              w={"100%"}
                                            >
                                              <FaChildDress />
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

                                  {item?._source?.gender2_class != "مرد" && (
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
                                      >
                                        classifier nudity
                                      </Text>
                                      <Box
                                        as={VStack}
                                        w={"100%"}
                                        alignItems={"start"}
                                      >
                                        <Text fontWeight={"bold"}>
                                          بالا تنه:
                                        </Text>
                                        {
                                          <Badge
                                            colorScheme="blue"
                                            px={3}
                                            py={1}
                                            borderRadius="full"
                                            fontSize="sm"
                                            shadow={"sm"}
                                            variant="subtle"
                                            _hover={{
                                              transform: "scale(1.05)",
                                              transition: "0.2s",
                                            }}
                                          >
                                            {item?._source?.nudity?.upper_body
                                              ?.label
                                              ? transNudity?.[
                                              item?._source?.nudity
                                                ?.upper_body?.label
                                              ] + ":    " ||
                                              "برچسبی موجود نیست"
                                              : "برچسبی موجود نیست"}
                                            {item?._source?.nudity?.upper_body?.prob?.toFixed(
                                              2
                                            )}
                                          </Badge>
                                        }
                                      </Box>
                                      <Box
                                        as={VStack}
                                        w={"100%"}
                                        alignItems={"start"}
                                        my={"10px"}
                                      >
                                        <Text fontWeight={"bold"}>
                                          میان تنه:
                                        </Text>
                                        <Badge
                                          colorScheme="blue"
                                          px={3}
                                          py={1}
                                          borderRadius="full"
                                          fontSize="sm"
                                          shadow={"sm"}
                                          variant="subtle"
                                          _hover={{
                                            transform: "scale(1.05)",
                                            transition: "0.2s",
                                          }}
                                        >
                                          {item?._source?.nudity?.lower_body
                                            ?.label
                                            ? transNudity?.[
                                            item?._source?.nudity
                                              ?.lower_body?.label
                                            ] + ":    " || "برچسبی موجود نیست"
                                            : "برچسبی موجود نیست"}
                                          {item?._source?.nudity?.lower_body?.prob?.toFixed(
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
                                          پایین تنه:
                                        </Text>
                                        <Badge
                                          colorScheme="blue"
                                          px={3}
                                          py={1}
                                          borderRadius="full"
                                          fontSize="sm"
                                          shadow={"sm"}
                                          variant="subtle"
                                          _hover={{
                                            transform: "scale(1.05)",
                                            transition: "0.2s",
                                          }}
                                        >
                                          {item?._source?.nudity?.lower_leg
                                            ?.label
                                            ? transNudity?.[
                                            item?._source?.nudity?.lower_leg
                                              ?.label
                                            ] + ":    " || "برچسبی موجود نیست"
                                            : "برچسبی موجود نیست"}
                                          {item?._source?.nudity?.lower_leg?.prob?.toFixed(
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
                                          پایین تنه چسبان:
                                        </Text>
                                        <Badge
                                          colorScheme="blue"
                                          px={3}
                                          py={1}
                                          borderRadius="full"
                                          fontSize="sm"
                                          shadow={"sm"}
                                          variant="subtle"
                                          _hover={{
                                            transform: "scale(1.05)",
                                            transition: "0.2s",
                                          }}
                                        >
                                          {item?._source?.nudity?.skiny_lower_body
                                            ?.label
                                            ? transNudity?.[
                                            item?._source?.nudity?.skiny_lower_body
                                              ?.label
                                            ] + ":    " || "برچسبی موجود نیست"
                                            : "برچسبی موجود نیست"}
                                          {item?._source?.nudity?.skiny_lower_body?.prob?.toFixed(
                                            2
                                          )}
                                        </Badge>
                                      </Box>
                                    </Box>
                                  )}

                                  {item?._source?.gender2_class != "مرد" && (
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
                                        {bellyLabel != 'null' && (
                                          <VStack alignItems={"start"}>
                                            {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                            <Badge
                                              colorScheme="blue"
                                              px={3}
                                              py={1}
                                              borderRadius="full"
                                              fontSize="sm"
                                              shadow={"sm"}
                                              variant="subtle"
                                              _hover={{
                                                transform: "scale(1.05)",
                                                transition: "0.2s",
                                              }}
                                            >
                                              {bellyLabel}: {bellyLabelPercent}
                                            </Badge>
                                          </VStack>
                                        )}
                                        {chestLabel != 'null' && (
                                          <VStack alignItems={"start"}>
                                            {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                            <Badge
                                              colorScheme="blue"
                                              px={3}
                                              py={1}
                                              borderRadius="full"
                                              fontSize="sm"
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
                                        {handLabel != 'null' && (
                                          <VStack alignItems={"start"}>
                                            {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                            <Badge
                                              colorScheme="blue"
                                              px={3}
                                              py={1}
                                              borderRadius="full"
                                              fontSize="sm"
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
                                        {armLabel != 'null' && (
                                          <VStack alignItems={"start"}>
                                            {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                            <Badge
                                              colorScheme="blue"
                                              px={3}
                                              py={1}
                                              borderRadius="full"
                                              fontSize="sm"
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
                                        {legLabel != 'null' && (
                                          <VStack alignItems={"start"}>
                                            {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                            <Badge
                                              colorScheme="blue"
                                              px={3}
                                              py={1}
                                              borderRadius="full"
                                              fontSize="sm"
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
                                        {thighLabel != 'null' && (
                                          <VStack alignItems={"start"}>
                                            {/* <Text color={'gray.400'} fontSize={'xs'}>{cls}</Text> */}
                                            <Badge
                                              colorScheme="blue"
                                              px={3}
                                              py={1}
                                              borderRadius="full"
                                              fontSize="sm"
                                              shadow={"sm"}
                                              variant="subtle"
                                              _hover={{
                                                transform: "scale(1.05)",
                                                transition: "0.2s",
                                              }}
                                            >
                                              {thighLabel}: {thighLabelPercent}
                                            </Badge>
                                          </VStack>
                                        )}
                                      </Wrap>
                                    </VStack>
                                  )}
                                </CardBody>
                                <Divider />
                                <CardFooter py={0}>
                                  <HStack
                                    w={"100%"}
                                    alignItems={"end"}
                                    justify="end"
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
                <HStack>
                  <Badge fontSize={'15px'} colorScheme="blue">{dataCameraStream?.data?.find?.(
                    (item) => item?.id == filters?.camera_selected
                  )?.name_1}</Badge >
                </HStack>
                <HStack>
                  {dataCameraStream2?.total && (
                    <HStack>
                      <Text fontWeight={"bold"} fontSize={"18px"}>
                        تعداد کل دوربین ها:
                      </Text>
                      <Text fontWeight={"bold"}>
                        {dataCameraStream2?.total || ""}
                      </Text>
                    </HStack>
                  )}
                  <Tooltip label="پاسخ فیلتر">
                    <IconButton
                      icon={<CiBoxList fontSize={"20px"} />}
                      onClick={onOpenResult}
                      backgroundColor={"#0F172A"}
                      color={"white"}
                    />
                  </Tooltip>
                  <Tooltip label="فیلتر">
                    <IconButton
                      icon={<AiOutlineFilter fontSize={"20px"} />}
                      onClick={onOpenFilter}
                      backgroundColor={"#0F172A"}
                      color={"white"}
                    />
                  </Tooltip>
                </HStack>
              </HStack>
              <VStack w={"100%"} h={"calc(100vh - 55px)"} spacing={0} alignItems={"stretch"}>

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
                          dataCameraStream?.data?.find?.(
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
                        <VStack
                          key={item?.id}
                          spacing={3}
                          align="stretch"
                          borderWidth="1px"
                          borderColor="gray.300"
                          borderRadius="15px"
                          bg="white"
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
                          <VStack align="start" spacing={2} px={2} pb={2}>
                            <HStack>
                              <Text
                                fontWeight="bold"
                                fontSize="lg"
                                color="gray.800"
                              >
                                {item?.name_1}
                              </Text>
                              <Text fontWeight={"bold"}>
                                {item?.accessory_type ? `- ` : ""}
                              </Text>
                              {item?.kind == "1" || item?.kind == "2" ? (
                                item?.accessory_icon ? (
                                  <Box
                                    dangerouslySetInnerHTML={{
                                      __html: item?.accessory_icon
                                        .replace(/width="[^"]*"/, `width="20px"`)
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
                            <Text color="gray.600" fontSize="md" noOfLines={1}>
                              {item?.name_2}
                            </Text>
                            <HStack
                              spacing={2}
                              color="gray.500"
                              fontSize="sm"
                              alignItems="center"
                            >
                              <Tooltip label="نمایش مختصات">
                                <IconButton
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
                              <Text>
                                {item?.province}، {item?.city}
                              </Text>
                            </HStack>
                            <HStack
                              spacing={2}
                              color="gray.500"
                              fontSize="sm"
                              alignItems="center"
                            >
                              <Text>وضعیت استریم:</Text>
                              <Badge colorScheme="yellow">
                                {processDic?.[item?.stream_manager_status]?.[0]}
                              </Badge>
                            </HStack>
                          </VStack>
                        </VStack>
                      ))}
                    </Grid>
                  )}

                </Box>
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

      <Drawer
        onClose={onCloseResult}
        isOpen={isOpenResult}
        size={"md"}
        placement="left"
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerBody>
            <VStack
              w="100%"
              spacing={2}
              align="stretch"
              height={"100vh"}
              overflowY="auto"
              pb={"60px"}
              padding={"10px"}
            >
              <HStack>
                <InputGroup>
                  <Input
                    placeholder="جست و جو..."
                    onChange={(e) => setFilters({ search: e.target.value })}
                    bg="gray.50"
                    borderRadius="md"
                    _placeholder={{ color: "gray.500" }}
                  />
                  <InputRightElement>
                    <IoSearch color="gray" />
                  </InputRightElement>
                </InputGroup>
              </HStack>
              <HStack w={"100%"} alignItems={"start"}>
                <Text fontWeight={"bold"} color={"gray"}>
                  تعداد دوربین:
                </Text>
                <Text fontWeight={"bold"} color={"gray"}>
                  {dataCameraStream2?.total}
                </Text>
              </HStack>
              {/* Camera List */}
              {isLoading2 ? (
                <Spinner bgColor={"black"} />
              ) : (
                <VStack align="stretch">
                  {dataCameraStream2?.data?.map((item, index) => (
                    <Box
                      key={item?.id}
                      p={4}
                      borderRadius="md"
                      bg={
                        filters?.camera_selected === item?.id
                          ? "blue.50"
                          : "white"
                      }
                      borderWidth={1}
                      borderColor={
                        filters?.camera_selected === item?.id
                          ? "blue.300"
                          : "gray.200"
                      }
                      cursor="pointer"
                      _hover={{ bg: "gray.50" }}
                      onClick={() =>
                        setFilters({
                          camera_selected: item?.id,
                          number_camera: index + 1,
                        })
                      }
                    >
                      <HStack spacing={4}>
                        <Checkbox
                          isChecked={filters?.camera_selected == item?.id}
                          onChange={(e) =>
                            setFilters({
                              camera_selected: item?.id,
                              number_camera: index + 1,
                            })
                          }
                          colorScheme="blue"
                        />
                        <VStack align="start" spacing={1}>
                          <Text fontWeight="semibold" color="black">
                            {item?.name_1}
                          </Text>
                          <HStack spacing={2}>
                            <Icon
                              as={MdOutlineVideoCameraFront}
                              color="gray.600"
                            />
                            <Text fontSize="sm" color="gray.600">
                              {item?.name_2}
                            </Text>
                            <Text fontSize="sm" color="gray.600">
                              {item?.id ? `(${item?.id})` : ""}
                            </Text>
                          </HStack>
                        </VStack>
                      </HStack>
                    </Box>
                  ))}
                  <Pagination
                    currentPage={filters?.page_stream}
                    totalPages={Math?.ceil(dataCameraStream2?.total / 100)}
                    onPageChange={handlePageChange2}
                    totalCount={dataCameraStream2?.total}
                    textSize="12px"
                  />
                </VStack>
              )}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <Modal isOpen={isOpenMap} onClose={onCloseMap}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody zIndex={99999999}>
            {coordinate && <MapWithAccordion clickedPosition={coordinate} />}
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
    </MainLayout>
  );
};

export default Main;
