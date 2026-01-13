import React, { useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Image,
  Stack,
  Heading,
  Text,
  Divider,
  ButtonGroup,
  Button,
  VStack,
  HStack,
  IconButton,
  Grid,
  GridItem,
  Box,
  Checkbox,
  RadioGroup,
  Radio,
  useToast,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverBody,
  Badge,
  Wrap,
  useColorModeValue,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Icon,
  WrapItem,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Switch,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import convertToPersianNumber from "../lib/convertPersianNumber";
import {
  IoCheckmark,
  IoDownloadOutline,
  IoBandageOutline,
  IoOpenOutline,
} from "react-icons/io5";
import { AiOutlineDelete, AiOutlineQuestion } from "react-icons/ai";
import { IoMdLocate, IoMdOpen } from "react-icons/io";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "jalali-moment";
import {
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import { Link } from "react-router-dom";
import SliderComponent from "../Slider";
import SliderF from "../SliderF";
import SliderShahrood from "../SliderShahrood";
import useSWRMutation from "swr/mutation";
import { BASE_URL } from "../../api";
import axios from "axios";
import { getConfig } from "../../config";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import { FaChildDress, FaUserShield } from "react-icons/fa6";
import { BsGenderAmbiguous } from "react-icons/bs";
import { keyframes } from "@emotion/react";
import { getApi } from "../lib/api";
import AnnotatedImage from "../../components/annotatedImage";
import _ from "lodash";
import InfoCard from "../infoCard";
import { MdOutlineLabelOff } from "react-icons/md";
import PoseTiles from "../../components/poseTiles";
import LabelRadioGroup from "../ui/LabelRadioGroup";
import { FaMale } from "react-icons/fa";
import { BiMessageSquareCheck, BiMessageSquareX } from "react-icons/bi";
import { GiAges } from "react-icons/gi";

const trans1 = {
  covered: "پوشیده",
  nude: "عریان کامل",
  semi_nude: "عریان ناقص",
  hide: "نامعلوم",
};
const trans4 = {
  covered: "پوشیده",
  nude: "عریان",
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
// const classTrans = [
//   { name:'fajr_tak_zan_mu' , title:'' }
// ]

const wave = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.7; }
  100% { transform: scale(1); opacity: 1; }
`;

const transNudity = {
  nude: "عریان",
  covered: "پوشیده",
  hide: "نامعلوم",
  loose: "غیر چسبان",
  skiny: "چسبان",
};

const truncate = (num, decimals) =>
  Math.trunc(num * 10 ** decimals) / 10 ** decimals;

const settings = {
  infinite: false,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 1,
  centerMode: false,
  centerPadding:
    window.innerWidth > 1500
      ? window.innerWidth > 1650
        ? window.innerWidth > 1750
          ? window.innerWidth > 1850
            ? window.innerWidth > 1950
              ? window.innerWidth > 2050
                ? "230px"
                : "220px"
              : "200"
            : "180px"
          : "160px"
        : "140"
      : window.innerWidth > 1400
      ? "110px"
      : window.innerWidth > 1300
      ? "100px"
      : window.innerWidth > 1200
      ? "90px"
      : window.innerWidth > 1100
      ? "80px"
      : window.innerWidth > 1000
      ? "65px"
      : window.innerWidth > 900
      ? "55px"
      : window.innerWidth > 800
      ? "40px"
      : window.innerWidth > 700
      ? "30px"
      : "120px", // Adjusts the space around the centered item
  focusOnSelect: true,
  arrows: false,
  variableWidth: false,
  rtl: false,
};

const nudityLabelGroup = [
  { value: "nude", label: "عریان" },
  { value: "covered", label: "پوشیده" },
  { value: "hide", label: "نامعلوم" },
];
const nudityLabelGroup1 = [
  { value: "nude", label: "عریان" },
  { value: "semi_nude", label: "نیمه عریان" },
  { value: "covered", label: "پوشیده" },
  { value: "hide", label: "نامعلوم" },
];

const nudityLabelGroup2 = [
  { value: "skiny", label: "چسبان" },
  { value: "loose", label: "غیر چسبان" },
  { value: "hide", label: "نامعلوم" },
];

const cdn = "https://cdn.d.aiengines.ir/";

const postRequest = async (url, { arg }) => {
  const api = getApi();
  const res = await api.post(url, arg);
  return res;
};

const patchRequest = async (
  url,
  { arg: { edited_gender, edited_hijab, confirm_age, id, ...data } }
) => {
  const api = getApi(); // getApi uses getConfig() safely

  await api.post(
    url +
      `?doc_id=${id}&edited_gender=${edited_gender || ""}&edited_hijab=${
        edited_hijab || ""
      }&confirm_age=${confirm_age || ""}`,
    null,
    {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
      },
    }
  );
};

const patchRequest2 = async (url, { arg }) => {
  const api = getApi();

  const res = await api.patch(url, arg, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
  return res;
};

const flash = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.1; }
  100% { opacity: 1; }
`;
const FaceCard = ({
  item,
  color,
  bts = false,
  onlyFrame = false,
  isTag = false,
  dataTag,
  setDataTag,
  mutate,
  labeling = false,
  sms = false,
  smsList = false,
  control = false,
  finalControl = false,
  smsMutate,
  smsConfirm = true,
  edit_status = true,
}) => {
  const toast = useToast();

  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isOpenDetailsSms,
    onOpen: onOpenDetailsSms,
    onClose: onCloseDetailsSms,
  } = useDisclosure();

  const [image, setImage] = useState("");
  const [annotation, setAnnotation] = useState("");
  const [imgSize, setImgSize] = useState({ width: 0, height: 0 });
  const [polygon, setPolygon] = useState(false);

  const { trigger } = useSWRMutation(`/v2/analyze/edited_frame`, patchRequest, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "برچسب با موفقیت ثبت شد  .",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
      mutate();
      smsMutate();
    },
  });

  const { trigger: triggerLabelReview } = useSWRMutation(
    `/v2/analyze/label_review`,
    patchRequest2,
    {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "برچسب با موفقیت ویرایش شد",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        mutate();
        smsMutate();
      },
    }
  );

  const { trigger: triggerSms } = useSWRMutation(
    `/v2/analyze/sms_submit`,
    postRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفق",
          description: "عملیات با موفقیت انجام شد",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        mutate();
        smsMutate();
      },
    }
  );

  useEffect(() => {
    if (!isOpen) {
      setAnnotation("");
    }
  }, [isOpen]);

  const [filters, setFilters] = useQueryParams({
    gender: withDefault(BooleanParam, true),
    hijab: withDefault(BooleanParam, true),
    findface: withDefault(BooleanParam, true),
    alavi: withDefault(BooleanParam, true),
    detect: withDefault(BooleanParam, false),
    resolution: withDefault(BooleanParam, false),
    shahrood: withDefault(BooleanParam, true),
    rokn: withDefault(BooleanParam, true),
    data_type: withDefault(StringParam, "online"),
  });

  const [tag, setTag] = useState("");

  const handleRes = ({ url }) => {
    window.open(url, "_blank");
  };

  const handleAddTag = async ({
    edited_gender,
    edited_hijab,
    confirm_age,
    id,
  }) => {
    await trigger({ edited_gender, edited_hijab, confirm_age, id });
  };

  const handleSubmitSms = (doc_id, status) => {
    console.log(doc_id, status);
    if (!finalControl) {
      triggerSms({ doc_id, send_sms_1: status });
    } else {
      triggerSms({ doc_id, send_sms_2: status });
    }
  };

  const parsedResult =
    item?.polygon?.result && JSON.parse(item?.polygon?.result);

  const labels = [];
  _?.isArray(parsedResult) &&
    parsedResult?.forEach((item) => {
      item.result.forEach((ann) => {
        const polygonlabels = ann.value.polygonlabels;
        if (polygonlabels && polygonlabels.length) {
          labels.push(...polygonlabels);
        }
      });
    });

  const borderColor = useColorModeValue("gray.200", "gray.700");
  const bg = useColorModeValue("whiteAlpha.900", "whiteAlpha.100");
  const textColor = useColorModeValue("gray.800", "gray.100");

  const bellyLabel =
    trans2?.["belly"] +
    " " +
    (trans4?.[item?.rokn_abadi_classifier?.belly?.label] || "");
  const bellyValue = item?.rokn_abadi_classifier?.belly?.label;
  const probNude = item?.rokn_abadi_classifier?.belly?.prob;

  const bellyLabelPercent =
    truncate(item?.rokn_abadi_classifier?.belly?.prob, 2) || 0;

  const chestLabel =
    trans2?.["chest"] +
    " " +
    (trans1?.[item?.rokn_abadi_classifier?.chest?.label] || "");
  const chestValue = item?.rokn_abadi_classifier?.chest?.label;
  const chestPercent = `${
    truncate(item?.rokn_abadi_classifier?.chest?.prob, 2) || 0
  }`;

  const handLabel =
    trans2?.["hand"] +
    " " +
    (trans1?.[item?.rokn_abadi_classifier?.hand?.label] || "");
  const handValue = item?.rokn_abadi_classifier?.hand?.label;
  const handLabelPercent = `${
    truncate(item?.rokn_abadi_classifier?.hand?.prob, 2) || 0
  }`;

  const armLabel =
    trans2?.["arm"] +
    " " +
    (trans1?.[item?.rokn_abadi_classifier?.arm?.label] || "");
  const armValue = item?.rokn_abadi_classifier?.arm?.label;
  const armLabelPercent = `${
    truncate(item?.rokn_abadi_classifier?.arm?.prob, 2) || 0
  }`;

  const legLabel =
    trans2?.["leg"] +
    " " +
    (trans1?.[item?.rokn_abadi_classifier?.leg?.label] || "");
  const legValue = item?.rokn_abadi_classifier?.leg?.label;
  const legLabelPercent = `${
    truncate(item?.rokn_abadi_classifier?.leg?.prob, 2) || 0
  }`;

  const thighLabel =
    trans2?.["thigh"] +
    " " +
    (trans4?.[item?.rokn_abadi_classifier?.thigh?.label] || "");
  const thighValue = item?.rokn_abadi_classifier?.thigh?.label;
  const thighLabelPercent = `${
    truncate(item?.rokn_abadi_classifier?.thigh?.prob, 2) || 0
  }`;

  const sangshoor_shinLabel =
    trans2?.["sangshoor_shin"] +
    " " +
    (trans3?.[item?.rokn_abadi_classifier?.sangshoor_shin?.label] || "سنگشور");
  const sangshoor_shinValue =
    item?.rokn_abadi_classifier?.sangshoor_shin?.label;
  const sangshoor_shinLabelPercent = `${
    truncate(item?.rokn_abadi_classifier?.sangshoor_shin?.prob, 2) || 0
  }`;

  const sangshoor_thighLabel =
    trans2?.["sangshoor_thigh"] +
    " " +
    (trans3?.[item?.rokn_abadi_classifier?.sangshoor_thigh?.label] || "سنگشور");
  const sangshoor_thighValue =
    item?.rokn_abadi_classifier?.sangshoor_thigh?.label;
  const sangshoor_thighLabelPercent = `${
    truncate(item?.rokn_abadi_classifier?.sangshoor_thigh?.prob, 2) || 0
  }`;

  const handleUpdateLabel = async ({ elastic_id, model_name, new_label }) => {
    await triggerLabelReview({ elastic_id, model_name, new_label });
  };

  const handleChange = (e) => {
    const value = e.target.checked; // true or false
    setPolygon(value);
  };

  return (
    <Card
      height={"fit-content"}
      border={"1px"}
      borderColor={"gray.400"}
      shadow={"none"}
      borderRadius={"30px"}
      backgroundColor={"#fff5eed6"}
      backdropFilter="blur(12.2px)"
    >
      <CardBody as={VStack} alignItems={"center"} p={"5px"}>
        {onlyFrame ? (
          <Grid
            templateAreas={`"main ""main "`}
            templateRows="repeat(1, 1fr)"
            templateColumns="repeat(1, 1fr)"
            gap={1}
            h={"300px"}
            w={"100%"}
          >
            <GridItem
              area={"main"}
              as={Stack}
              position={"relative"}
              h={"300px"}
            >
              <Image
                border={"1px"}
                borderColor={"gray"}
                w={"100%"}
                h={"100%"}
                src={
                  item?.frame_url?.startsWith("http")
                    ? item?.frame_url
                    : getConfig()?.CDN_BASE_URL + item?.frame_url
                }
                borderRadius="md"
                overflow={"hidden"}
              />
              <Box
                position={"absolute"}
                w={"100%"}
                borderRadius={"md"}
                style={{
                  background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)`,
                }}
                h={"60px"}
                bottom={0}
              ></Box>

              <VStack
                position={"absolute"}
                bottom={"0"}
                p={2}
                w={"100%"}
                alignItems={"start"}
                justifyContent={"start"}
              >
                <Text color={"white"} fontSize={"xs"}>
                  فریم {item?.track_id}
                </Text>
                <VStack w={"100%"} alignItems={"start"}>
                  <Text color={"white"} fontSize={"xs"}>
                    {convertToPersianNumber(
                      moment(item?.created_at).format("HH:mm:ss_jYYYY/jM/jD")
                    )}
                  </Text>
                </VStack>
                <HStack>
                  {filters.gender && (
                    <Text pr={"5px"} color={"white"}>
                      {!filters.detect
                        ? item?.gender2_class
                        : item?.gender || "درصف برچسب"}
                    </Text>
                  )}
                  {filters.hijab && (
                    <Text borderRight={"1px"} pr={"5px"} color={"white"}>
                      {!filters.detect
                        ? item?.hijab2_class
                        : item?.hijab || "در صف برچسب"}
                    </Text>
                  )}
                </HStack>
              </VStack>
            </GridItem>
          </Grid>
        ) : filters?.findface ? (
          !control ? (
            <Grid
              templateAreas={`"main main frame frame find find find find find find"
                            "main main info info find find find find find find"
                            "main2 main2 classifier classifier classifier classifier polygon polygon polygon polygon"
                            "main2 main2 classifier classifier classifier classifier polygon polygon polygon polygon"`}
              templateRows="repeat(4, 1fr)"
              templateColumns="repeat(10, 1fr)"
              gap={"10px"}
              h={"1050px"}
              w={"100%"}
            >
              <GridItem
                area={"main"}
                as={Stack}
                position={"relative"}
                h={"100%"}
              >
                <Box
                  position={"relative"}
                  overflow={"hidden"}
                  w={"100%"}
                  borderRadius={"20px"}
                  shadow={"md"}
                  h={"100%"}
                >
                  <Box position="relative" role="group" w="100%" h={"100%"}>
                    <Box
                      p={"15px"}
                      border={"1px"}
                      borderColor={"gray.200"}
                      borderRadius={"20px"}
                      w="100%"
                      h={"100%"}
                      bgColor={"white"}
                    >
                      <Stack spacing={2} align="start" w="100%">
                        <Text
                          fontSize="14px"
                          fontWeight="bold"
                          color={textColor}
                          w={"100%"}
                          borderColor={borderColor}
                          pb={2}
                          mb={"10px"}
                        >
                          تصویر اصلی
                        </Text>
                      </Stack>
                      <Box shadow={"md"} border={"1px"} borderColor={"white"}>
                        <Image
                          w="100%"
                          h="440px"
                          src={
                            item?.frame_url?.startsWith("http")
                              ? item?.frame_url
                              : getConfig()?.CDN_BASE_URL + item?.frame_url
                          }
                          cursor={"pointer"}
                          borderRadius="15px"
                          transition="transform 0.3s ease-in-out"
                          _groupHover={{ transform: "scale(1.1)" }}
                          onClick={(e) => {
                            setImage(
                              item?.frame_url?.startsWith("http")
                                ? item?.frame_url
                                : getConfig()?.CDN_BASE_URL + item?.frame_url
                            );
                            onOpen();
                          }}
                        />
                      </Box>
                    </Box>

                    <Box
                      h="120px"
                      w="100%"
                      background="rgba(129, 101, 100, 0.69)"
                      backdropFilter="blur(6.2px)"
                      position="absolute"
                      bottom="-40px"
                      borderBottomLeftRadius="15px"
                      overflow="hidden"
                      transition="all 0.3s ease"
                      borderRadius={"10px"}
                      borderTop={"1px"}
                      borderColor={"white"}
                      shadow={"md"}
                      _groupHover={{
                        h: "0px", // collapse height
                        opacity: 0, // fade out
                      }}
                    />
                    <VStack
                      position={"absolute"}
                      bottom={"16px"}
                      px={2}
                      w={"100%"}
                      alignItems={"start"}
                      justifyContent={"start"}
                      _groupHover={{
                        h: "0px", // collapse height
                        opacity: 0, // fade out
                      }}
                    >
                      <HStack
                        w={"100%"}
                        justifyContent={"space-between"}
                        alignItems={"flex-start"}
                        gap={0}
                      >
                        <VStack w={"100%"} alignItems={"start"} gap={"5px"}>
                          {filters.gender && (
                            <HStack gap={"5px"}>
                              <Icon
                                as={FaMale}
                                color={"white"}
                                fontSize={"17px"}
                              />{" "}
                              <Text color={"white"} fontSize={"10px"}>
                                {!filters.detect
                                  ? item?.gender2_class
                                  : item?.gender || "در صف برچسب"}
                              </Text>
                            </HStack>
                          )}
                          {filters.hijab && item?.gender2_class != "مرد" && (
                            <HStack gap={"5px"}>
                              <Icon as={FaUserShield} color={"white"} />
                              <Text
                                color={"white"}
                                w={"fit-content"}
                                fontSize={"10px"}
                              >
                                {!filters.detect
                                  ? item?.hijab2_class
                                  : item?.hijab || "در صف برچسب"}
                              </Text>
                            </HStack>
                          )}
                          {item?.rokn_abadi_age && (
                            <HStack gap={"5px"}>
                              <Icon as={GiAges} color={"white"} />
                              <Text
                                color={"white"}
                                w={"fit-content"}
                                fontSize={"10px"}
                              >
                                سن ({Math.trunc(item?.rokn_abadi_age?.age)})
                              </Text>
                            </HStack>
                          )}
                        </VStack>
                        <VStack
                          w={"100%"}
                          alignItems={"start"}
                          gap={"5px"}
                          justifyContent={"start"}
                        >
                          <Text color={"white"} fontSize={"10px"}>
                            فریم {item?.track_id}
                          </Text>
                          <Text color={"white"} fontSize={"10px"}>
                            {convertToPersianNumber(
                              moment(item?.created_at).format(
                                "HH:mm:ss_jYYYY/jM/jD"
                              )
                            )}
                          </Text>
                        </VStack>
                      </HStack>
                    </VStack>
                  </Box>
                </Box>
              </GridItem>

              <GridItem
                as={Stack}
                position={"relative"}
                h={"100%"}
                area={"frame"}
                border={"1px"}
                borderColor={"gray.200"}
                shadow={"md"}
                background="white"
                padding={"15px"}
                borderRadius={"20px"}
              >
                <Stack spacing={2} align="start" w="100%">
                  <Text
                    fontSize="14px"
                    fontWeight="bold"
                    color={textColor}
                    w={"100%"}
                    borderColor={borderColor}
                    pb={1}
                  >
                    تصویر چهره
                  </Text>
                </Stack>
                <Box
                  h={"100%"}
                  display={"flex"}
                  flexDir={"column"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <Image
                    mb={"5px"}
                    w="150px"
                    height="160px"
                    fit={"fill"}
                    cursor={"pointer"}
                    shadow={"sm"}
                    src={
                      item?.face_url?.startsWith("http")
                        ? item?.face_url
                        : getConfig()?.CDN_BASE_URL + item?.face_url
                    }
                    alt="Green double couch with wooden legs"
                    borderRadius="15px"
                    onClick={(e) => {
                      setImage(
                        item?.face_url?.startsWith("http")
                          ? item?.face_url
                          : getConfig()?.CDN_BASE_URL + item?.face_url
                      );
                      onOpen();
                    }}
                  />
                </Box>
              </GridItem>
              <GridItem
                as={Stack}
                position={"relative"}
                h={"100%"}
                shadow={"md"}
                area={"info"}
                border={"1px"}
                borderColor={"gray.200"}
                background="white"
                padding={"15px"}
                borderRadius={"20px"}
              >
                <Stack spacing={"2px"} align="start" w="100%">
                  <Text
                    fontSize="14px"
                    fontWeight="bold"
                    color={textColor}
                    w={"100%"}
                    borderColor={borderColor}
                    pb={1}
                  >
                    جزئیات
                  </Text>
                </Stack>
                <InfoCard
                  key={item.id}
                  item={item}
                  convertToPersianNumber={convertToPersianNumber}
                />
              </GridItem>
              {filters.resolution && !filters.detect && (
                <GridItem
                  as={Stack}
                  position={"relative"}
                  h={"148px"}
                  area={"rezo"}
                >
                  <Image
                    height={"100%"}
                    border={"1px"}
                    borderColor={"gray"}
                    w={"100%"}
                    fit={"fill"}
                    src={
                      item?.frame_url?.startsWith("http")
                        ? item?.frame_url
                        : getConfig()?.CDN_BASE_URL + item?.frame_url
                    }
                    alt="Green double couch with wooden legs"
                    borderRadius="md"
                    cursor={"pointer"}
                    onClick={(e) =>
                      handleRes({
                        url: item?.frame_url?.startsWith("http")
                          ? item?.frame_url
                          : getConfig()?.CDN_BASE_URL + item?.frame_url,
                      })
                    }
                  />
                  <Box
                    position={"absolute"}
                    borderRadius={"md"}
                    w={"100%"}
                    style={{
                      background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)`,
                    }}
                    h={"60px"}
                    bottom={0}
                  ></Box>
                  {filters.resolution && !filters.detect && (
                    <Text
                      position={"absolute"}
                      bottom={"0"}
                      p={2}
                      color={"white"}
                      boxShadow={10}
                      shadow={10}
                      textShadow={10}
                      fontSize={"xs"}
                    >
                      سوپر رزولوشن
                    </Text>
                  )}
                </GridItem>
              )}
              <GridItem
                as={Box}
                area="find"
                _hover={{
                  transform: "translateY(-4px)",
                  transition: "all 0.2s ease-in-out",
                }}
              >
                <VStack
                  w={"100%"}
                  borderRadius="20px"
                  border={"1px"}
                  borderColor={"gray.200"}
                  background="white"
                  sx={{
                    backdropFilter: "blur(28px)",
                    WebkitBackdropFilter: "blur(8px)",
                  }}
                  padding={"15px"}
                  shadow={"sm"}
                  h={"100%"}
                >
                  {/* Header */}
                  {!filters?.detect && !!filters?.rokn && (
                    <Stack spacing={2} align="start" w="100%">
                      <Text
                        fontSize="14px"
                        fontWeight="bold"
                        color={textColor}
                        w={"100%"}
                        borderColor={borderColor}
                        pb={1}
                        textAlign={"start"}
                      >
                        تشخیص هویت FR
                      </Text>
                    </Stack>
                  )}

                  {/* Image / Slider Section */}
                  {!filters?.detect && !!filters?.rokn && (
                    <Stack
                      className="slider-container"
                      w="100%"
                      h="100%"
                      justifyContent={"start"}
                      borderRadius={"15px"}
                      p={"5px"}
                    >
                      {item ? (
                        <SliderShahrood
                          item={item}
                          settings={settings}
                          bts={bts}
                          color={color || ""}
                        />
                      ) : (
                        <Stack
                          h="100%"
                          alignItems="center"
                          justifyContent="center"
                          py={6}
                        >
                          <Text
                            color={textColor}
                            fontWeight="bold"
                            fontSize="lg"
                          >
                            هویت موجود نیست
                          </Text>
                        </Stack>
                      )}
                    </Stack>
                  )}
                </VStack>

                {/* Labels Section */}
              </GridItem>
              <GridItem
                area={"main2"}
                as={Stack}
                position={"relative"}
                h={"100%"}
              >
                <Box
                  as={VStack}
                  h={"100%"}
                  w={"100%"}
                  border={"1px"}
                  borderColor={"gray.200"}
                  bgColor={"white"}
                  padding={"15px"}
                  alignItems={"center"}
                  justifyContent={"start"}
                  borderRadius={"20px"}
                  shadow={"md"}
                  role="group"
                >
                  <HStack
                    spacing={2}
                    align="start"
                    w="100%"
                    zIndex={99999999999}
                  >
                    <Text
                      fontSize="14px"
                      fontWeight="bold"
                      color={textColor}
                      w={"100%"}
                      borderColor={borderColor}
                      pb={1}
                      textAlign={"start"}
                    >
                      تصویر برچسب خورده
                    </Text>
                    {filters?.data_type != "dataset" && (
                      <VStack>
                        <Text fontSize={"2xs"}>پولیگان</Text>
                        <Switch
                          onChange={handleChange}
                          dir="ltr"
                          isChecked={polygon}
                        ></Switch>
                      </VStack>
                    )}
                  </HStack>{" "}
                  {filters?.data_type == "dataset" ? (
                    <Image
                      src={
                        item?.frame_url?.startsWith("http")
                          ? item?.frame_url
                          : getConfig()?.CDN_BASE_URL + item?.frame_url
                      }
                      h={"300px"}
                      w={"200px"}
                      borderRadius={"10px"}
                    />
                  ) : (
                    item?.keypoints && (
                      <PoseTiles
                        src={item?.body_url}
                        keypoints={polygon ? item?.keypoints || [] : []}
                      />
                    )
                  )}
                  {sms && (
                    <Box
                      h="60px"
                      w="100%"
                      background={sms ? "#FF0000" : "rgba(43, 88, 27, 0.73)"}
                      backdropFilter="blur(6.2px)"
                      position="absolute"
                      bottom="0"
                      borderRadius="10px"
                      borderTop="1px"
                      borderColor="white"
                      shadow="md"
                      animation={`${wave} 1.4s ease-in-out infinite`}
                      transformOrigin="center"
                    />
                  )}
                  <VStack
                    position={"absolute"}
                    bottom={"0px"}
                    px={4}
                    w={"100%"}
                    h="60px"
                    alignItems={"center"}
                    justifyContent={"center"}
                    onClick={onOpenDetailsSms}
                    cursor={"pointer"}
                  >
                    {sms && (
                      <HStack w={"100%"} justifyContent={"space-between"}>
                        <HStack>
                          <HStack>
                            <Icon
                              as={BiMessageSquareCheck}
                              color={"white"}
                              fontSize={"25px"}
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
                    )}
                  </VStack>
                  {/* {item?.polygon?.result && <AnnotatedImage src={item?.body_url} annotations={_?.isArray(JSON.parse(item?.polygon?.result)) ? JSON.parse(item?.polygon?.result)?.[0]?.result : []} setImage={setImage} onOpen={onOpen} setAnnotation={setAnnotation} />} */}
                </Box>
              </GridItem>
              <GridItem
                as={Box}
                area="polygon"
                _hover={{
                  transform: "translateY(-4px)",
                  transition: "all 0.2s ease-in-out",
                }}
              >
                <Box
                  w={"100%"}
                  h={"100%"}
                  border={"1px"}
                  borderColor={"gray.200"}
                  borderRadius={"20px"}
                  padding={"15px"}
                  bgColor={"white"}
                  display="flex"
                  flexDir={"column"}
                  gap={2}
                  shadow={"md"}
                >
                  <Text
                    fontWeight="semibold"
                    fontSize="14px"
                    color={"black"}
                    w={"100%"}
                    borderColor={"gray.200"}
                  >
                    classifier nudity
                  </Text>
                  <VStack
                    gap={0}
                    bgColor={"blue.50"}
                    borderRadius={"15px"}
                    h={"100%"}
                    padding={"10px"}
                    shadow={"sm"}
                  >
                    {/* <Box as={VStack} w={"100%"} alignItems={"start"}>
                      <Text fontWeight={"bold"}>بالا تنه:</Text>
                      <HStack gap={4}>
                        {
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
                            {item?.nudity?.skiny_upper_body?.label
                              ? transNudity?.[item?.nudity?.skiny_upper_body?.label] +
                                  ":    " || "برچسبی موجود نیست"
                              : "برچسبی موجود نیست"}
                            {item?.nudity?.skiny_upper_body?.prob?.toFixed(2)}
                          </Badge>
                        }
                        <LabelRadioGroup
                          groupData={nudityLabelGroup2}
                          value={item?.nudity?.skiny_upper_body?.label}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "nudity.skiny_upper_body",
                              new_label: labelValue,
                            })
                          }
                        />
                      </HStack>
                    </Box>
                    {/* <Box
                      as={VStack}
                      w={"100%"}
                      alignItems={"start"}
                      my={"10px"}
                    >
                      <Text fontWeight={"bold"}>میان تنه:</Text>
                      <HStack gap={4}>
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
                          {item?.nudity?.lower_body?.label
                            ? transNudity?.[item?.nudity?.lower_body?.label] +
                                ":    " || "برچسبی موجود نیست"
                            : "برچسبی موجود نیست"}
                          {item?.nudity?.lower_body?.prob?.toFixed(2)}
                        </Badge>
                        <LabelRadioGroup
                          groupData={nudityLabelGroup}
                          value={item?.nudity?.lower_body?.label}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "nudity.lower_body",
                              new_label: labelValue,
                            })
                          }
                        />
                      </HStack>
                    </Box>
                    <Box as={VStack} w={"100%"} alignItems={"start"}>
                      <Text fontWeight={"bold"}>پایین تنه:</Text>
                      <HStack gap={4}>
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
                          {item?.nudity?.lower_leg?.label
                            ? transNudity?.[item?.nudity?.lower_leg?.label] +
                                ":    " || "برچسبی موجود نیست"
                            : "برچسبی موجود نیست"}
                          {item?.nudity?.lower_leg?.prob?.toFixed(2)}
                        </Badge>
                        <LabelRadioGroup
                          groupData={nudityLabelGroup1}
                          value={item?.nudity?.lower_leg?.label}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "nudity.lower_leg",
                              new_label: labelValue,
                            })
                          }
                        />
                      </HStack>
                    </Box> */}
                    {/* <Box as={VStack} w={"100%"} alignItems={"start"} mt={'10px'}>
                    <Text fontWeight={"bold"}>بالا تنه چسبان:</Text>
                    <HStack gap={4}>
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
                        {item?.nudity?.lower_leg?.label
                          ? transNudity?.[item?.nudity?.lower_leg?.label] +
                          ":    " || "برچسبی موجود نیست"
                          : "برچسبی موجود نیست"}
                        {item?.nudity?.lower_leg?.prob?.toFixed(2)}
                      </Badge>
                      <LabelRadioGroup
                        groupData={nudityLabelGroup2}
                        value={item?.nudity?.lower_leg?.label}
                        onChange={(labelValue) =>
                          handleUpdateLabel({
                            elastic_id: item?.id,
                            model_name: "nudity.lower_leg",
                            new_label: labelValue,
                          })
                        }
                      />
                    </HStack>
                  </Box> */}
                    <Box
                      as={VStack}
                      w={"100%"}
                      alignItems={"start"}
                      mt={"10px"}
                    >
                      <Text fontWeight={"bold"}>پایین تنه چسبان:</Text>
                      <HStack gap={4}>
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
                          {item?.nudity?.skiny_lower_body?.label
                            ? transNudity?.[
                                item?.nudity?.skiny_lower_body?.label
                              ] + ":    " || "برچسبی موجود نیست"
                            : "برچسبی موجود نیست"}
                          {item?.nudity?.skiny_lower_body?.prob?.toFixed(2)}
                        </Badge>
                        <LabelRadioGroup
                          groupData={nudityLabelGroup2}
                          value={item?.nudity?.skiny_lower_body?.label}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "nudity.skiny_lower_body",
                              new_label: labelValue,
                            })
                          }
                        />
                      </HStack>
                    </Box>
                    <Box
                      as={VStack}
                      w={"100%"}
                      alignItems={"start"}
                      mt={"10px"}
                    >
                      <Text fontWeight={"bold"}>بالا تنه چسبان:</Text>
                      <HStack gap={4}>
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
                          {item?.nudity?.skiny_upper_body?.label
                            ? transNudity?.[
                                item?.nudity?.skiny_upper_body?.label
                              ] + ":    " || "برچسبی موجود نیست"
                            : "برچسبی موجود نیست"}
                          {item?.nudity?.skiny_upper_body?.prob?.toFixed(2)}
                        </Badge>
                        <LabelRadioGroup
                          groupData={nudityLabelGroup2}
                          value={item?.nudity?.skiny_upper_body?.label}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "nudity.skiny_upper_body",
                              new_label: labelValue,
                            })
                          }
                        />
                      </HStack>
                    </Box>
                  </VStack>
                </Box>
              </GridItem>
              <GridItem
                as={Box}
                area="classifier"
                _hover={{
                  transform: "translateY(-4px)",
                  transition: "all 0.2s ease-in-out",
                }}
              >
                <VStack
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
                  borderColor={"gray.200"}
                  padding={"15px"}
                  shadow={"md"}
                  h={"100%"}
                >
                  <Text
                    fontSize="14px"
                    fontWeight="bold"
                    color={textColor}
                    w={"100%"}
                    borderColor={borderColor}
                  >
                    برچسب classifier
                  </Text>
                  <VStack
                    bgColor={"blue.50"}
                    h={"100%"}
                    w={"100%"}
                    borderRadius={"15px"}
                    padding={"10px"}
                    shadow={"sm"}
                    alignItems={"start"}
                    gap={"12px"}
                  >
                    {
                      <HStack>
                        {bellyLabel ? (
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
                              {bellyLabel}: {bellyLabelPercent}
                            </Badge>
                          </VStack>
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            برچسب شکم موجود نیست
                          </Text>
                        )}
                        <RadioGroup
                          as={Wrap}
                          gap={"5px"}
                          value={bellyValue}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "rokn_abadi_classifier.belly",
                              new_label: labelValue,
                            })
                          }
                        >
                          <Radio value="covered">
                            <Text fontSize={"10px"}> پوشیده</Text>
                          </Radio>
                          <Radio value="nude">
                            <Text fontSize={"10px"}>عریان</Text>
                          </Radio>
                          <Radio value="hide">
                            <Text fontSize={"10px"}>نامعلوم</Text>
                          </Radio>
                        </RadioGroup>
                      </HStack>
                    }
                    {
                      <HStack alignItems={"start"} justifyContent={"start"}>
                        {chestLabel ? (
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
                              {chestLabel}: {chestPercent}
                            </Badge>
                          </VStack>
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            برچسب سینه موجود نیست
                          </Text>
                        )}
                        <RadioGroup
                          as={Wrap}
                          gap={"5px"}
                          value={chestValue}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "rokn_abadi_classifier.chest",
                              new_label: labelValue,
                            })
                          }
                        >
                          <Radio value="covered">
                            <Text fontSize={"10px"}>پوشیده</Text>
                          </Radio>
                          <Radio value="semi_nude">
                            <Text fontSize={"10px"}>عریان ناقص</Text>
                          </Radio>
                          <Radio value="nude">
                            <Text fontSize={"10px"}>عریان کامل</Text>
                          </Radio>
                          <Radio value="hide">
                            <Text fontSize={"10px"}>نامعلوم</Text>
                          </Radio>
                        </RadioGroup>
                      </HStack>
                    }
                    {
                      <HStack alignItems={"start"}>
                        {handLabel ? (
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
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            برچسب دست موجود نیست
                          </Text>
                        )}
                        <RadioGroup
                          as={Wrap}
                          gap={"5px"}
                          value={handValue}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "rokn_abadi_classifier.hand",
                              new_label: labelValue,
                            })
                          }
                        >
                          <Radio value="covered">
                            <Text fontSize={"10px"}> پوشیده</Text>
                          </Radio>
                          <Radio value="semi_nude">
                            <Text fontSize={"10px"}>عریان ناقص</Text>
                          </Radio>
                          <Radio value="nude">
                            <Text fontSize={"10px"}> عریان کامل</Text>
                          </Radio>
                          <Radio value="hide">
                            <Text fontSize={"10px"}>نامعلوم</Text>
                          </Radio>
                        </RadioGroup>
                      </HStack>
                    }
                    {
                      <HStack alignItems={"start"}>
                        {armLabel ? (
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
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            برچسب دست بازو موجود نیست
                          </Text>
                        )}
                        <RadioGroup
                          as={Wrap}
                          gap={"5px"}
                          value={armValue}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "rokn_abadi_classifier.arm",
                              new_label: labelValue,
                            })
                          }
                        >
                          <Radio value="covered">
                            <Text fontSize={"10px"}> پوشیده</Text>
                          </Radio>
                          <Radio value="semi_nude">
                            <Text fontSize={"10px"}>عریان ناقص</Text>
                          </Radio>
                          <Radio value="nude">
                            <Text fontSize={"10px"}>عریان کامل</Text>
                          </Radio>
                          <Radio value="hide">
                            <Text fontSize={"10px"}>نامعلوم</Text>
                          </Radio>
                        </RadioGroup>
                      </HStack>
                    }
                    {
                      <HStack alignItems={"start"}>
                        {legLabel ? (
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
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            برچسب پا موجود نیست
                          </Text>
                        )}
                        <RadioGroup
                          as={Wrap}
                          gap={"5px"}
                          value={legValue}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "rokn_abadi_classifier.leg",
                              new_label: labelValue,
                            })
                          }
                        >
                          <Radio value="covered">
                            <Text fontSize={"10px"}> پوشیده</Text>
                          </Radio>
                          <Radio value="semi_nude">
                            <Text fontSize={"10px"}> عریان ناقص</Text>
                          </Radio>
                          <Radio value="nude">
                            <Text fontSize={"10px"}>عریان کامل</Text>
                          </Radio>
                          <Radio value="hide">
                            <Text fontSize={"10px"}>نامعلوم</Text>
                          </Radio>
                        </RadioGroup>
                      </HStack>
                    }
                    {
                      <HStack alignItems={"start"}>
                        {thighLabel ? (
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
                              {thighLabel}: {thighLabelPercent}
                            </Badge>
                          </VStack>
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            برچسب ران موجود نیست
                          </Text>
                        )}
                        <RadioGroup
                          as={Wrap}
                          gap={"5px"}
                          value={thighValue}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name: "rokn_abadi_classifier.thigh",
                              new_label: labelValue,
                            })
                          }
                        >
                          <Radio value="covered">
                            <Text fontSize={"10px"}> پوشیده</Text>
                          </Radio>
                          <Radio value="nude">
                            <Text fontSize={"10px"}>عریان</Text>
                          </Radio>
                          <Radio value="hide">
                            <Text fontSize={"10px"}>نامعلوم</Text>
                          </Radio>
                        </RadioGroup>
                      </HStack>
                    }
                    {
                      <HStack alignItems={"start"}>
                        {sangshoor_shinLabel ? (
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
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            برچسب ران موجود نیست
                          </Text>
                        )}
                        <RadioGroup
                          as={Wrap}
                          gap={"5px"}
                          value={sangshoor_shinValue}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name:
                                "rokn_abadi_classifier.sangshoor_shin",
                              new_label: labelValue,
                            })
                          }
                        >
                          <Radio value="covered">
                            <Text fontSize={"10px"}> بدون سنگشور</Text>
                          </Radio>
                          <Radio value="nude">
                            <Text fontSize={"10px"}> با سنگشور</Text>
                          </Radio>
                          <Radio value="hide">
                            <Text fontSize={"10px"}>نامعلوم</Text>
                          </Radio>
                        </RadioGroup>
                      </HStack>
                    }
                    {
                      <HStack alignItems={"start"}>
                        {sangshoor_thighLabel ? (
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
                        ) : (
                          <Text fontSize="sm" color="gray.500">
                            برچسب ران موجود نیست
                          </Text>
                        )}
                        <RadioGroup
                          as={Wrap}
                          gap={"5px"}
                          value={sangshoor_thighValue}
                          onChange={(labelValue) =>
                            handleUpdateLabel({
                              elastic_id: item?.id,
                              model_name:
                                "rokn_abadi_classifier.sangshoor_thigh",
                              new_label: labelValue,
                            })
                          }
                        >
                          <Radio value="covered">
                            <Text fontSize={"10px"}> بدون سنگشور</Text>
                          </Radio>
                          <Radio value="nude">
                            <Text fontSize={"10px"}> با سنگشور</Text>
                          </Radio>
                          <Radio value="hide">
                            <Text fontSize={"10px"}>نامعلوم</Text>
                          </Radio>
                        </RadioGroup>
                      </HStack>
                    }
                  </VStack>
                </VStack>
              </GridItem>
            </Grid>
          ) : (
            <Tabs w={"100%"}>
              <TabList>
                <Tab>برچسب های هویت</Tab>
                <Tab>تشخیص هویت</Tab>
              </TabList>

              <TabPanels>
                <TabPanel px={1}>
                  <Grid
                    templateAreas={`
                            "main2 main2 classifier classifier classifier classifier polygon polygon polygon polygon"
                            "main2 main2 classifier classifier classifier classifier polygon polygon polygon polygon"
                            `}
                    templateRows="repeat(2, 1fr)"
                    templateColumns="repeat(10, 1fr)"
                    gap={"10px"}
                    h={"500px"}
                    w={"100%"}
                  >
                    <GridItem
                      area={"main2"}
                      as={Stack}
                      position={"relative"}
                      h={"100%"}
                    >
                      <Box
                        as={VStack}
                        h={"100%"}
                        w={"100%"}
                        border={"1px"}
                        borderColor={"gray.200"}
                        bgColor={"white"}
                        padding={"15px"}
                        alignItems={"center"}
                        justifyContent={"start"}
                        borderRadius={"20px"}
                        shadow={"md"}
                        role="group"
                      >
                        <HStack
                          spacing={2}
                          align="start"
                          w="100%"
                          zIndex={99999999999}
                          textAlign={"start"}
                        >
                          <Text
                            fontSize="14px"
                            fontWeight="bold"
                            color={textColor}
                            w={"100%"}
                            borderColor={borderColor}
                            pb={1}
                          >
                            تصویر برچسب خورده
                          </Text>
                          <VStack>
                            <Text fontSize={"2xs"}>پولیگان</Text>
                            <Switch
                              onChange={handleChange}
                              dir="ltr"
                              isChecked={polygon}
                            ></Switch>
                          </VStack>
                        </HStack>
                        <PoseTiles
                          src={item?.body_url}
                          keypoints={polygon ? item?.keypoints || [] : []}
                        />
                        {sms && (
                          <Box
                            h="60px"
                            w="100%"
                            background={
                              sms ? "#FF0000" : "rgba(43, 88, 27, 0.73)"
                            }
                            backdropFilter="blur(6.2px)"
                            position="absolute"
                            bottom="0"
                            borderRadius="10px"
                            borderTop="1px"
                            borderColor="white"
                            shadow="md"
                            animation={`${wave} 1.4s ease-in-out infinite`}
                            transformOrigin="center"
                          />
                        )}
                        <VStack
                          position={"absolute"}
                          bottom={"0px"}
                          px={4}
                          w={"100%"}
                          h="60px"
                          alignItems={"center"}
                          justifyContent={"center"}
                          onClick={onOpenDetailsSms}
                          cursor={"pointer"}
                        >
                          {sms && (
                            <HStack w={"100%"} justifyContent={"space-between"}>
                              <HStack>
                                <HStack>
                                  <Icon
                                    as={BiMessageSquareCheck}
                                    color={"white"}
                                    fontSize={"25px"}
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
                          )}
                        </VStack>
                        {/* {item?.polygon?.result && <AnnotatedImage src={item?.body_url} annotations={_?.isArray(JSON.parse(item?.polygon?.result)) ? JSON.parse(item?.polygon?.result)?.[0]?.result : []} setImage={setImage} onOpen={onOpen} setAnnotation={setAnnotation} />} */}
                      </Box>
                    </GridItem>
                    <GridItem
                      as={Box}
                      area="polygon"
                      _hover={{
                        transform: "translateY(-4px)",
                        transition: "all 0.2s ease-in-out",
                      }}
                    >
                      <Box
                        w={"100%"}
                        h={"100%"}
                        border={"1px"}
                        borderColor={"gray.200"}
                        borderRadius={"20px"}
                        padding={"15px"}
                        bgColor={"white"}
                        display="flex"
                        flexDir={"column"}
                        gap={2}
                        shadow={"md"}
                      >
                        <Text
                          fontWeight="semibold"
                          fontSize="14px"
                          color={"black"}
                          w={"100%"}
                          borderColor={"gray.200"}
                        >
                          classifier nudity
                        </Text>
                        <VStack
                          gap={0}
                          bgColor={"blue.50"}
                          borderRadius={"15px"}
                          h={"100%"}
                          padding={"10px"}
                          shadow={"sm"}
                        >
                          <Box
                            as={VStack}
                            w={"100%"}
                            alignItems={"start"}
                            mt={"10px"}
                          >
                            <Text fontWeight={"bold"}>پایین تنه چسبان:</Text>
                            <HStack gap={4}>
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
                                {item?.nudity?.skiny_lower_body?.label
                                  ? transNudity?.[
                                      item?.nudity?.skiny_lower_body?.label
                                    ] + ":    " || "برچسبی موجود نیست"
                                  : "برچسبی موجود نیست"}
                                {item?.nudity?.skiny_lower_body?.prob?.toFixed(
                                  2
                                )}
                              </Badge>
                              <LabelRadioGroup
                                groupData={nudityLabelGroup2}
                                edit_status={edit_status}
                                value={item?.nudity?.skiny_lower_body?.label}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name: "nudity.skiny_lower_body",
                                    new_label: labelValue,
                                  })
                                }
                              />
                            </HStack>
                          </Box>
                          <Box
                            as={VStack}
                            w={"100%"}
                            alignItems={"start"}
                            mt={"10px"}
                          >
                            <Text fontWeight={"bold"}>بالا تنه چسبان:</Text>
                            <HStack gap={4}>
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
                                {item?.nudity?.skiny_upper_body?.label
                                  ? transNudity?.[
                                      item?.nudity?.skiny_upper_body?.label
                                    ] + ":    " || "برچسبی موجود نیست"
                                  : "برچسبی موجود نیست"}
                                {item?.nudity?.skiny_upper_body?.prob?.toFixed(
                                  2
                                )}
                              </Badge>
                              <LabelRadioGroup
                                edit_status={edit_status}
                                groupData={nudityLabelGroup2}
                                value={item?.nudity?.skiny_upper_body?.label}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name: "nudity.skiny_upper_body",
                                    new_label: labelValue,
                                  })
                                }
                              />
                            </HStack>
                          </Box>
                        </VStack>
                      </Box>
                    </GridItem>
                    <GridItem
                      as={Box}
                      area="classifier"
                      _hover={{
                        transform: "translateY(-4px)",
                        transition: "all 0.2s ease-in-out",
                      }}
                    >
                      <VStack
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
                        borderColor={"gray.200"}
                        padding={"15px"}
                        shadow={"md"}
                        h={"100%"}
                      >
                        <Text
                          fontSize="14px"
                          fontWeight="bold"
                          color={textColor}
                          w={"100%"}
                          borderColor={borderColor}
                        >
                          برچسب classifier
                        </Text>
                        <VStack
                          bgColor={"blue.50"}
                          h={"100%"}
                          w={"100%"}
                          borderRadius={"15px"}
                          padding={"10px"}
                          shadow={"sm"}
                          alignItems={"start"}
                          gap={"16px"}
                        >
                          {
                            <HStack>
                              {bellyLabel ? (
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
                                    {bellyLabel}: {bellyLabelPercent}
                                  </Badge>
                                </VStack>
                              ) : (
                                <Text fontSize="sm" color="gray.500">
                                  برچسب شکم موجود نیست
                                </Text>
                              )}
                              <RadioGroup
                                isDisabled={!edit_status}
                                as={HStack}
                                gap={"5px"}
                                value={bellyValue}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name: "rokn_abadi_classifier.belly",
                                    new_label: labelValue,
                                  })
                                }
                              >
                                <Radio value="covered">
                                  <Text fontSize={"10px"}> پوشیده</Text>
                                </Radio>
                                <Radio value="nude">
                                  <Text fontSize={"10px"}>عریان</Text>
                                </Radio>
                                <Radio value="hide">
                                  <Text fontSize={"10px"}>نامعلوم</Text>
                                </Radio>
                              </RadioGroup>
                            </HStack>
                          }
                          {
                            <HStack
                              alignItems={"start"}
                              justifyContent={"start"}
                            >
                              {chestLabel ? (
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
                                    {chestLabel}: {chestPercent}
                                  </Badge>
                                </VStack>
                              ) : (
                                <Text fontSize="sm" color="gray.500">
                                  برچسب سینه موجود نیست
                                </Text>
                              )}
                              <RadioGroup
                                isDisabled={!edit_status}
                                as={Wrap}
                                gap={"5px"}
                                value={chestValue}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name: "rokn_abadi_classifier.chest",
                                    new_label: labelValue,
                                  })
                                }
                              >
                                <Radio value="covered">
                                  <Text fontSize={"10px"}>پوشیده</Text>
                                </Radio>
                                <Radio value="semi_nude">
                                  <Text fontSize={"10px"}>عریان ناقص</Text>
                                </Radio>
                                <Radio value="nude">
                                  <Text fontSize={"10px"}>عریان کامل</Text>
                                </Radio>
                                <Radio value="hide">
                                  <Text fontSize={"10px"}>نامعلوم</Text>
                                </Radio>
                              </RadioGroup>
                            </HStack>
                          }
                          {
                            <HStack alignItems={"start"}>
                              {handLabel ? (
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
                              ) : (
                                <Text fontSize="sm" color="gray.500">
                                  برچسب دست موجود نیست
                                </Text>
                              )}
                              <RadioGroup
                                isDisabled={!edit_status}
                                as={Wrap}
                                gap={"5px"}
                                value={handValue}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name: "rokn_abadi_classifier.hand",
                                    new_label: labelValue,
                                  })
                                }
                              >
                                <Radio value="covered">
                                  <Text fontSize={"10px"}> پوشیده</Text>
                                </Radio>
                                <Radio value="semi_nude">
                                  <Text fontSize={"10px"}>عریان ناقص</Text>
                                </Radio>
                                <Radio value="nude">
                                  <Text fontSize={"10px"}> عریان کامل</Text>
                                </Radio>
                                <Radio value="hide">
                                  <Text fontSize={"10px"}>نامعلوم</Text>
                                </Radio>
                              </RadioGroup>
                            </HStack>
                          }
                          {
                            <HStack alignItems={"start"}>
                              {armLabel ? (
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
                              ) : (
                                <Text fontSize="sm" color="gray.500">
                                  برچسب دست بازو موجود نیست
                                </Text>
                              )}
                              <RadioGroup
                                isDisabled={!edit_status}
                                as={Wrap}
                                gap={"5px"}
                                value={armValue}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name: "rokn_abadi_classifier.arm",
                                    new_label: labelValue,
                                  })
                                }
                              >
                                <Radio value="covered">
                                  <Text fontSize={"10px"}> پوشیده</Text>
                                </Radio>
                                <Radio value="semi_nude">
                                  <Text fontSize={"10px"}>عریان ناقص</Text>
                                </Radio>
                                <Radio value="nude">
                                  <Text fontSize={"10px"}>عریان کامل</Text>
                                </Radio>
                                <Radio value="hide">
                                  <Text fontSize={"10px"}>نامعلوم</Text>
                                </Radio>
                              </RadioGroup>
                            </HStack>
                          }
                          {
                            <HStack alignItems={"start"}>
                              {legLabel ? (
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
                              ) : (
                                <Text fontSize="sm" color="gray.500">
                                  برچسب پا موجود نیست
                                </Text>
                              )}
                              <RadioGroup
                                isDisabled={!edit_status}
                                as={Wrap}
                                gap={"5px"}
                                value={legValue}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name: "rokn_abadi_classifier.leg",
                                    new_label: labelValue,
                                  })
                                }
                              >
                                <Radio value="covered">
                                  <Text fontSize={"10px"}> پوشیده</Text>
                                </Radio>
                                <Radio value="semi_nude">
                                  <Text fontSize={"10px"}> عریان ناقص</Text>
                                </Radio>
                                <Radio value="nude">
                                  <Text fontSize={"10px"}>عریان کامل</Text>
                                </Radio>
                                <Radio value="hide">
                                  <Text fontSize={"10px"}>نامعلوم</Text>
                                </Radio>
                              </RadioGroup>
                            </HStack>
                          }
                          {
                            <HStack alignItems={"start"}>
                              {thighLabel ? (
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
                                    {thighLabel}: {thighLabelPercent}
                                  </Badge>
                                </VStack>
                              ) : (
                                <Text fontSize="sm" color="gray.500">
                                  برچسب ران موجود نیست
                                </Text>
                              )}
                              <RadioGroup
                                isDisabled={!edit_status}
                                as={HStack}
                                gap={"5px"}
                                value={thighValue}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name: "rokn_abadi_classifier.thigh",
                                    new_label: labelValue,
                                  })
                                }
                              >
                                <Radio value="covered">
                                  <Text fontSize={"10px"}> پوشیده</Text>
                                </Radio>
                                <Radio value="nude">
                                  <Text fontSize={"10px"}>عریان</Text>
                                </Radio>
                                <Radio value="hide">
                                  <Text fontSize={"10px"}>نامعلوم</Text>
                                </Radio>
                              </RadioGroup>
                            </HStack>
                          }
                          {
                            <HStack alignItems={"start"}>
                              {sangshoor_shinLabel ? (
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
                              ) : (
                                <Text fontSize="sm" color="gray.500">
                                  برچسب ران موجود نیست
                                </Text>
                              )}
                              <RadioGroup
                                isDisabled={!edit_status}
                                as={Wrap}
                                gap={"5px"}
                                value={sangshoor_shinValue}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name:
                                      "rokn_abadi_classifier.sangshoor_shin",
                                    new_label: labelValue,
                                  })
                                }
                              >
                                <Radio value="covered">
                                  <Text fontSize={"10px"}> بدون سنگشور</Text>
                                </Radio>
                                <Radio value="nude">
                                  <Text fontSize={"10px"}> با سنگشور</Text>
                                </Radio>
                                <Radio value="hide">
                                  <Text fontSize={"10px"}>نامعلوم</Text>
                                </Radio>
                              </RadioGroup>
                            </HStack>
                          }
                          {
                            <HStack alignItems={"start"}>
                              {sangshoor_thighLabel ? (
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
                              ) : (
                                <Text fontSize="sm" color="gray.500">
                                  برچسب ران موجود نیست
                                </Text>
                              )}
                              <RadioGroup
                                isDisabled={!edit_status}
                                as={Wrap}
                                gap={"5px"}
                                value={sangshoor_thighValue}
                                onChange={(labelValue) =>
                                  handleUpdateLabel({
                                    elastic_id: item?.id,
                                    model_name:
                                      "rokn_abadi_classifier.sangshoor_thigh",
                                    new_label: labelValue,
                                  })
                                }
                              >
                                <Radio value="covered">
                                  <Text fontSize={"10px"}> بدون سنگشور</Text>
                                </Radio>
                                <Radio value="nude">
                                  <Text fontSize={"10px"}> با سنگشور</Text>
                                </Radio>
                                <Radio value="hide">
                                  <Text fontSize={"10px"}>نامعلوم</Text>
                                </Radio>
                              </RadioGroup>
                            </HStack>
                          }
                        </VStack>
                      </VStack>
                    </GridItem>
                  </Grid>
                </TabPanel>
                <TabPanel px={1}>
                  <Grid
                    templateAreas={`"main main frame frame find find find find find find"
                            "main main info info find find find find find find"
                            `}
                    templateRows="repeat(2, 1fr)"
                    templateColumns="repeat(10, 1fr)"
                    gap={"10px"}
                    h={"620px"}
                    w={"100%"}
                  >
                    <GridItem
                      area={"main"}
                      as={Stack}
                      position={"relative"}
                      h={"100%"}
                    >
                      <Box
                        position={"relative"}
                        overflow={"hidden"}
                        w={"100%"}
                        borderRadius={"20px"}
                        shadow={"md"}
                        h={"100%"}
                      >
                        <Box
                          position="relative"
                          role="group"
                          w="100%"
                          h={"100%"}
                        >
                          <Box
                            p={"15px"}
                            border={"1px"}
                            borderColor={"gray.200"}
                            borderRadius={"20px"}
                            w="100%"
                            h={"100%"}
                            bgColor={"white"}
                          >
                            <Stack spacing={2} align="start" w="100%">
                              <Text
                                fontSize="14px"
                                fontWeight="bold"
                                color={textColor}
                                w={"100%"}
                                borderColor={borderColor}
                                pb={2}
                                mb={"10px"}
                              >
                                تصویر اصلی
                              </Text>
                            </Stack>
                            <Box
                              shadow={"md"}
                              border={"1px"}
                              borderColor={"white"}
                            >
                              <Image
                                w="100%"
                                h="440px"
                                src={
                                  item?.frame_url?.startsWith("http")
                                    ? item?.frame_url
                                    : getConfig()?.CDN_BASE_URL +
                                      item?.frame_url
                                }
                                cursor={"pointer"}
                                borderRadius="15px"
                                transition="transform 0.3s ease-in-out"
                                _groupHover={{ transform: "scale(1.1)" }}
                                onClick={(e) => {
                                  setImage(
                                    item?.frame_url?.startsWith("http")
                                      ? item?.frame_url
                                      : getConfig()?.CDN_BASE_URL +
                                          item?.frame_url
                                  );
                                  onOpen();
                                }}
                              />
                            </Box>
                          </Box>

                          <Box
                            h="120px"
                            w="100%"
                            background="rgba(129, 101, 100, 0.69)"
                            backdropFilter="blur(6.2px)"
                            position="absolute"
                            bottom="-40px"
                            borderBottomLeftRadius="15px"
                            overflow="hidden"
                            transition="all 0.3s ease"
                            borderRadius={"10px"}
                            borderTop={"1px"}
                            borderColor={"white"}
                            shadow={"md"}
                            _groupHover={{
                              h: "0px", // collapse height
                              opacity: 0, // fade out
                            }}
                          />
                          <VStack
                            position={"absolute"}
                            bottom={"16px"}
                            px={2}
                            w={"100%"}
                            alignItems={"start"}
                            justifyContent={"start"}
                            _groupHover={{
                              h: "0px", // collapse height
                              opacity: 0, // fade out
                            }}
                          >
                            <HStack
                              w={"100%"}
                              justifyContent={"space-between"}
                              alignItems={"flex-start"}
                              gap={0}
                            >
                              <VStack
                                w={"100%"}
                                alignItems={"start"}
                                gap={"5px"}
                              >
                                {filters.gender && (
                                  <HStack gap={"5px"}>
                                    <Icon
                                      as={FaMale}
                                      color={"white"}
                                      fontSize={"17px"}
                                    />{" "}
                                    <Text color={"white"} fontSize={"10px"}>
                                      {!filters.detect
                                        ? item?.gender2_class
                                        : item?.gender || "در صف برچسب"}
                                    </Text>
                                  </HStack>
                                )}
                                {filters.hijab &&
                                  item?.gender2_class != "مرد" && (
                                    <HStack gap={"5px"}>
                                      <Icon as={FaUserShield} color={"white"} />
                                      <Text
                                        color={"white"}
                                        w={"fit-content"}
                                        fontSize={"10px"}
                                      >
                                        {!filters.detect
                                          ? item?.hijab2_class
                                          : item?.hijab || "در صف برچسب"}
                                      </Text>
                                    </HStack>
                                  )}
                                {item?.rokn_abadi_age && (
                                  <HStack gap={"5px"}>
                                    <Icon as={GiAges} color={"white"} />
                                    <Text
                                      color={"white"}
                                      w={"fit-content"}
                                      fontSize={"10px"}
                                    >
                                      سن (
                                      {Math.trunc(item?.rokn_abadi_age?.age)})
                                    </Text>
                                  </HStack>
                                )}
                              </VStack>
                              <VStack
                                w={"100%"}
                                alignItems={"start"}
                                gap={"5px"}
                                justifyContent={"start"}
                              >
                                <Text color={"white"} fontSize={"10px"}>
                                  فریم {item?.track_id}
                                </Text>
                                <Text color={"white"} fontSize={"10px"}>
                                  {convertToPersianNumber(
                                    moment(item?.created_at).format(
                                      "HH:mm:ss_jYYYY/jM/jD"
                                    )
                                  )}
                                </Text>
                              </VStack>
                            </HStack>
                          </VStack>
                        </Box>
                      </Box>
                    </GridItem>

                    <GridItem
                      as={Stack}
                      position={"relative"}
                      h={"100%"}
                      area={"frame"}
                      border={"1px"}
                      borderColor={"gray.200"}
                      shadow={"md"}
                      background="white"
                      padding={"15px"}
                      borderRadius={"20px"}
                    >
                      <Stack spacing={2} align="start" w="100%">
                        <Text
                          fontSize="14px"
                          fontWeight="bold"
                          color={textColor}
                          w={"100%"}
                          borderColor={borderColor}
                          pb={1}
                        >
                          تصویر چهره
                        </Text>
                      </Stack>
                      <Box
                        h={"100%"}
                        display={"flex"}
                        flexDir={"column"}
                        alignItems={"center"}
                        justifyContent={"center"}
                      >
                        <Image
                          mb={"5px"}
                          w="150px"
                          height="160px"
                          fit={"fill"}
                          cursor={"pointer"}
                          shadow={"sm"}
                          src={
                            item?.face_url?.startsWith("http")
                              ? item?.face_url
                              : getConfig()?.CDN_BASE_URL + item?.face_url
                          }
                          alt="Green double couch with wooden legs"
                          borderRadius="15px"
                          onClick={(e) => {
                            setImage(
                              item?.face_url?.startsWith("http")
                                ? item?.face_url
                                : getConfig()?.CDN_BASE_URL + item?.face_url
                            );
                            onOpen();
                          }}
                        />
                      </Box>
                    </GridItem>
                    <GridItem
                      as={Stack}
                      position={"relative"}
                      h={"100%"}
                      shadow={"md"}
                      area={"info"}
                      border={"1px"}
                      borderColor={"gray.200"}
                      background="white"
                      padding={"15px"}
                      borderRadius={"20px"}
                    >
                      <Stack spacing={"2px"} align="start" w="100%">
                        <Text
                          fontSize="14px"
                          fontWeight="bold"
                          color={textColor}
                          w={"100%"}
                          borderColor={borderColor}
                          pb={1}
                        >
                          جزئیات
                        </Text>
                      </Stack>
                      <InfoCard
                        key={item.id}
                        item={item}
                        convertToPersianNumber={convertToPersianNumber}
                      />
                    </GridItem>
                    {filters.resolution && !filters.detect && (
                      <GridItem
                        as={Stack}
                        position={"relative"}
                        h={"148px"}
                        area={"rezo"}
                      >
                        <Image
                          height={"100%"}
                          border={"1px"}
                          borderColor={"gray"}
                          w={"100%"}
                          fit={"fill"}
                          src={
                            item?.frame_url?.startsWith("http")
                              ? item?.frame_url
                              : getConfig()?.CDN_BASE_URL + item?.frame_url
                          }
                          alt="Green double couch with wooden legs"
                          borderRadius="md"
                          cursor={"pointer"}
                          onClick={(e) =>
                            handleRes({
                              url: item?.frame_url?.startsWith("http")
                                ? item?.frame_url
                                : getConfig()?.CDN_BASE_URL + item?.frame_url,
                            })
                          }
                        />
                        <Box
                          position={"absolute"}
                          borderRadius={"md"}
                          w={"100%"}
                          style={{
                            background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)`,
                          }}
                          h={"60px"}
                          bottom={0}
                        ></Box>
                        {filters.resolution && !filters.detect && (
                          <Text
                            position={"absolute"}
                            bottom={"0"}
                            p={2}
                            color={"white"}
                            boxShadow={10}
                            shadow={10}
                            textShadow={10}
                            fontSize={"xs"}
                          >
                            سوپر رزولوشن
                          </Text>
                        )}
                      </GridItem>
                    )}
                    <GridItem
                      as={Box}
                      area="find"
                      _hover={{
                        transform: "translateY(-4px)",
                        transition: "all 0.2s ease-in-out",
                      }}
                    >
                      <VStack
                        w={"100%"}
                        borderRadius="20px"
                        border={"1px"}
                        borderColor={"gray.200"}
                        background="white"
                        sx={{
                          backdropFilter: "blur(28px)",
                          WebkitBackdropFilter: "blur(8px)",
                        }}
                        padding={"15px"}
                        shadow={"sm"}
                        h={"100%"}
                      >
                        {/* Header */}
                        {!filters?.detect && !!filters?.rokn && (
                          <Stack spacing={2} align="start" w="100%">
                            <Text
                              fontSize="14px"
                              fontWeight="bold"
                              color={textColor}
                              w={"100%"}
                              borderColor={borderColor}
                              pb={1}
                              textAlign={"start"}
                            >
                              تشخیص هویت FR
                            </Text>
                          </Stack>
                        )}

                        {/* Image / Slider Section */}
                        {!filters?.detect && !!filters?.rokn && (
                          <Stack
                            className="slider-container"
                            w="100%"
                            h="100%"
                            justifyContent={"start"}
                            borderRadius={"15px"}
                            p={"5px"}
                          >
                            {item ? (
                              <SliderShahrood
                                item={item}
                                settings={settings}
                                bts={bts}
                                color={color || ""}
                              />
                            ) : (
                              <Stack
                                h="100%"
                                alignItems="center"
                                justifyContent="center"
                                py={6}
                              >
                                <Text
                                  color={textColor}
                                  fontWeight="bold"
                                  fontSize="lg"
                                >
                                  هویت موجود نیست
                                </Text>
                              </Stack>
                            )}
                          </Stack>
                        )}
                      </VStack>

                      {/* Labels Section */}
                    </GridItem>
                  </Grid>
                </TabPanel>
              </TabPanels>
            </Tabs>
          )
        ) : (
          <Grid
            templateAreas={`"main main frame""main main rezo"`}
            templateRows="repeat(3, 1fr)"
            templateColumns="repeat(3, 1fr)"
            gap={1}
            h={"300px"}
            w={"100%"}
          >
            <GridItem
              area={"main"}
              as={Stack}
              position={"relative"}
              h={"300px"}
            >
              <Image
                border={"1px"}
                borderColor={"gray"}
                w={"100%"}
                h={"100%"}
                src={
                  item?.frame_url?.startsWith("http")
                    ? item?.frame_url
                    : getConfig()?.CDN_BASE_URL + item?.frame_url
                }
                borderRadius="md"
                overflow={"hidden"}
              />
              <Box
                position={"absolute"}
                w={"100%"}
                borderRadius={"md"}
                style={{
                  background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)`,
                }}
                h={"60px"}
                bottom={0}
              ></Box>

              <VStack
                position={"absolute"}
                top={"0"}
                p={2}
                w={"100%"}
                alignItems={"start"}
                justifyContent={"start"}
              >
                <Text color={"white"} fontSize={"xs"}>
                  فریم {item?.track_id}
                </Text>
                <VStack w={"100%"} alignItems={"start"}>
                  {/* <Text color={'white'} fontSize={'xs'}>زمان:</Text> */}
                  <Text color={"white"} fontSize={"xs"}>
                    {convertToPersianNumber(
                      moment(item?.created_at).format("HH:mm:ss_jYYYY/jM/jD")
                    )}
                  </Text>
                </VStack>
              </VStack>
              <HStack
                position={"absolute"}
                bottom={"0"}
                p={2}
                w={"100%"}
                alignItems={"start"}
                justifyContent={"start"}
              >
                {filters.gender && (
                  <Text pr={"5px"} color={"white"}>
                    {!filters.detect
                      ? item?.gender2_class
                      : item?.gender || "در صف برچسب"}
                  </Text>
                )}
                {filters.hijab && (
                  <Text borderRight={"1px"} pr={"5px"} color={"white"}>
                    {!filters.detect
                      ? item?.hijab2_class
                      : item?.hijab || "در صف برچسب"}
                  </Text>
                )}
              </HStack>
            </GridItem>
            <GridItem
              as={Stack}
              position={"relative"}
              h={"148px"}
              area={"frame"}
              overflow={"hidden"}
            >
              <Zoom>
                <Image
                  border={"1px"}
                  borderColor={"gray"}
                  // w={'100%'}
                  h={"100%"}
                  fit={"cover"}
                  src={
                    item?.face_url?.startsWith("http")
                      ? item?.face_url
                      : getConfig()?.CDN_BASE_URL + item?.face_url
                  }
                  alt="Green double couch with wooden legs"
                  borderRadius="md"
                />
              </Zoom>
            </GridItem>
            {filters.resolution && !filters.detect && (
              <GridItem
                as={Stack}
                position={"relative"}
                h={"148px"}
                area={"rezo"}
              >
                <Image
                  height={"100%"}
                  border={"1px"}
                  borderColor={"gray"}
                  w={"100%"}
                  fit={"fill"}
                  src={
                    item?.frame_url?.startsWith("http")
                      ? item?.frame_url
                      : getConfig()?.CDN_BASE_URL + item?.frame_url
                  }
                  alt="Green double couch with wooden legs"
                  borderRadius="md"
                  cursor={"pointer"}
                  onClick={(e) =>
                    handleRes({
                      url: item?.frame_url?.startsWith("http")
                        ? item?.frame_url
                        : getConfig()?.CDN_BASE_URL + item?.frame_url,
                    })
                  }
                />
                <Box
                  position={"absolute"}
                  borderRadius={"md"}
                  w={"100%"}
                  style={{
                    background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)`,
                  }}
                  h={"60px"}
                  bottom={0}
                ></Box>
                {filters.resolution && !filters.detect && (
                  <Text
                    position={"absolute"}
                    bottom={"0"}
                    p={2}
                    color={"white"}
                    boxShadow={10}
                    shadow={10}
                    textShadow={10}
                    fontSize={"xs"}
                  >
                    سوپر رزولوشن
                  </Text>
                )}
              </GridItem>
            )}
          </Grid>
        )}
      </CardBody>
      {labeling && (
        <CardFooter as={VStack} alignItems={"start"} p={2}>
          <HStack
            w={"100%"}
            justifyContent={"space-between"}
            alignItems={"start"}
          >
            <VStack alignItems={"start"} w={"100%"} gap={0}>
              <VStack
                justifyContent={"space-between"}
                w={"100%"}
                gap={0}
                alignItems={"start"}
              >
                {item?.gender_class && (
                  <HStack w={"100%"} alignItems={"start"}>
                    <Text
                      animation={
                        item?.gender_class !== item?.gender2_class &&
                        item?.body_conf > item?.gender2_conf
                          ? `${flash} 1s infinite`
                          : "none"
                      }
                      fontSize="sm"
                      fontWeight="bold"
                      color={
                        item?.gender_class !== item?.gender2_class
                          ? item?.body_conf > item?.gender2_conf
                            ? "blue.500"
                            : "red.500"
                          : "gray.800"
                      }
                    >
                      {item?.gender_class} ({item?.body_conf?.toFixed(3)})
                    </Text>
                  </HStack>
                )}
                {item?.hijab_class && (
                  <>
                    <Divider orientation="vertical" />
                    <HStack
                      w={"100%"}
                      alignItems={"start"}
                      textAlign={"start"}
                      spacing={2}
                    >
                      <Text
                        animation={
                          (
                            item?.hijab2_class == " "
                              ? item?.gender_class !== item?.gender2_class &&
                                item?.body_conf > item?.gender2_conf
                              : item?.hijab_class !== item?.hijab2_class &&
                                item?.body_conf > item?.hijab2_conf
                          )
                            ? `${flash} 1s infinite`
                            : "none"
                        }
                        w={"max-content"}
                        fontSize="sm"
                        fontWeight="bold"
                        color={
                          item?.hijab2_class == " "
                            ? item?.gender_class !== item?.gender2_class
                              ? item?.body_conf > item?.gender2_conf
                                ? "blue.500"
                                : "red.500"
                              : "gray.800"
                            : item?.hijab_class !== item?.hijab2_class
                            ? item?.body_conf > item?.hijab2_conf
                              ? "blue.500"
                              : "red.500"
                            : "gray.800"
                        }
                      >
                        {item?.hijab_class} ({item?.body_conf?.toFixed(3)})
                      </Text>
                    </HStack>
                  </>
                )}
              </VStack>

              {smsConfirm && (
                <FormControl display="flex" alignItems="center" gap={"5px"}>
                  <Badge
                    fontSize={"xs"}
                    bgColor={"green.600"}
                    borderRadius={"10px"}
                    color={"white"}
                    p={"5px"}
                    shadow={"sm"}
                    animation={sms && `${wave} 1.4s ease-in-out infinite`}
                  >
                    {finalControl
                      ? "ارسال پیامک نهایی"
                      : "ارسال پیامک قبل نهایی"}
                  </Badge>
                  <Switch
                    isDisabled={!edit_status}
                    dir="ltr"
                    isChecked={
                      finalControl
                        ? item?.send_sms_2
                        : item?.send_sms_1
                        ? item?.send_sms_1
                        : sms
                    }
                    onChange={(e) => {
                      if (e.target.checked) {
                        handleSubmitSms(item?.id, e.target.checked);
                      } else {
                        handleSubmitSms(item?.id, e.target.checked);
                      }
                    }}
                  />
                  <Badge
                    fontSize={"xs"}
                    bgColor={"red.600"}
                    borderRadius={"10px"}
                    color={"white"}
                    p={"5px"}
                    shadow={"sm"}
                    animation={!sms && `${wave} 1.4s ease-in-out infinite`}
                  >
                    {finalControl
                      ? "عدم ارسال پیامک نهایی"
                      : "عدم ارسال پیامک قبل نهایی"}
                  </Badge>
                </FormControl>
              )}

              {/* {control && (
                <Button
                  mt={16}
                  mr={2}
                  borderRadius={"3xl"}
                  colorScheme="red"
                  onClick={() => handleSubmitSms(item?.id)}
                >
                  {finalControl ? "ارسال پیامک نهایی" : "ارسال پیامک اولیه"}
                </Button>
              )} */}
            </VStack>
            <VStack w={"100%"} alignItems={"start"}>
              <Text fontWeight={"bold"}>جنسیت:</Text>
              <RadioGroup
                isDisabled={!edit_status}
                as={VStack}
                value={item?.edited_gender || item?.gender2_class}
                onChange={(e) => {
                  handleAddTag({ edited_gender: e, id: item?.id });
                }}
              >
                <HStack alignItems={"end"} alignSelf={"start"}>
                  <Radio value="مرد">مرد</Radio>
                  {(item?.edited_gender
                    ? item?.edited_gender === "مرد"
                    : item?.gender2_class === "مرد") && (
                    <Text
                      fontSize={"sm"}
                      fontWeight={"bold"}
                      colorScheme="blue"
                    >
                      ({item?.gender2_conf?.toFixed(3)})
                    </Text>
                  )}
                </HStack>
                <HStack alignItems={"end"} alignSelf={"start"}>
                  <Radio value="زن">زن</Radio>
                  {(item?.edited_gender
                    ? item?.edited_gender === "زن"
                    : item?.gender2_class === "زن") && (
                    <Text
                      fontSize={"sm"}
                      fontWeight={"bold"}
                      colorScheme="blue"
                    >
                      ({item?.gender2_conf?.toFixed(3)})
                    </Text>
                  )}
                </HStack>
              </RadioGroup>
            </VStack>
            <VStack w={"100%"} alignItems={"start"}>
              <Text fontWeight={"bold"}>حجاب:</Text>
              <RadioGroup
                isDisabled={!edit_status}
                as={VStack}
                value={item?.edited_hijab || item?.hijab2_class}
                alignItems={"start"}
                onChange={(e) => {
                  handleAddTag({ edited_hijab: e, id: item?.id });
                }}
              >
                <HStack alignItems={"end"}>
                  <Radio value="حجاب ناقص">حجاب ناقص</Radio>
                  {(item?.edited_hijab
                    ? item?.edited_hijab === "حجاب ناقص"
                    : item?.hijab2_class === "حجاب ناقص") && (
                    <Text
                      fontSize={"sm"}
                      fontWeight={"bold"}
                      colorScheme="blue"
                    >
                      ({item?.hijab2_conf?.toFixed(3)})
                    </Text>
                  )}
                </HStack>
                <HStack alignItems={"end"}>
                  <Radio value="بی حجاب">بی حجاب</Radio>
                  {(item?.edited_hijab
                    ? item?.edited_hijab === "بی حجاب"
                    : item?.hijab2_class === "بی حجاب") && (
                    <Text
                      fontSize={"sm"}
                      fontWeight={"bold"}
                      colorScheme="blue"
                    >
                      ({item?.hijab2_conf?.toFixed(3)})
                    </Text>
                  )}
                </HStack>
                <HStack alignItems={"end"}>
                  <Radio value="با حجاب">با حجاب</Radio>
                  {(item?.edited_hijab
                    ? item?.edited_hijab === "با حجاب"
                    : item?.hijab2_class === "با حجاب") && (
                    <Text
                      fontSize={"sm"}
                      fontWeight={"bold"}
                      colorScheme="blue"
                    >
                      ({item?.hijab2_conf?.toFixed(3)})
                    </Text>
                  )}
                </HStack>
              </RadioGroup>
            </VStack>
            <VStack w={"100%"} alignItems={"start"}>
              <HStack>
                <Text fontWeight={"bold"}>سن:</Text>
                <Text fontWeight={"bold"}>
                  {item?.rokn_abadi_age
                    ? Math.trunc(item?.rokn_abadi_age?.age)
                    : "-"}
                </Text>
              </HStack>
              <RadioGroup
                isDisabled={!edit_status}
                as={VStack}
                value={item?.rokn_abadi_age?.confirm}
                alignItems={"start"}
                onChange={(e) => {
                  handleAddTag({ confirm_age: e, id: item?.id });
                }}
              >
                <HStack alignItems={"end"}>
                  <Radio value={true}>تایید</Radio>
                </HStack>
                <HStack alignItems={"end"}>
                  <Radio value={false}>عدم تایید</Radio>
                </HStack>
              </RadioGroup>
            </VStack>
          </HStack>
        </CardFooter>
      )}

      <Modal isOpen={isOpen} onClose={onClose} isCentered>
        <ModalOverlay bg="rgba(0,0,0,0.7)" /> {/* optional dark overlay */}
        <ModalContent
          bg="transparent"
          boxShadow="none"
          maxW="fit-content"
          overflow="hidden"
        >
          <ModalBody p={0} bg="transparent">
            {!annotation && (
              <Image src={image} w="100%" h="100%" objectFit="contain" />
            )}
            {annotation && (
              <AnnotatedImage
                src={image}
                annotations={annotation}
                filter={true}
              />
            )}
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
              {smsList &&
                smsList?.map((item) => (
                  <WrapItem>
                    <Badge
                      colorScheme="blue"
                      whiteSpace={"normal"}
                      fontSize={"lg"}
                    >
                      {item}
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
    </Card>
  );
};

export default React.memo(FaceCard);
