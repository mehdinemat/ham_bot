import React, { useEffect, useRef, useState } from "react";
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
  useToast,
  Box,
  Tooltip,
  Grid,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Center,
  Progress,
  Spinner,
  Badge,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverArrow,
  PopoverCloseButton,
  PopoverHeader,
  PopoverBody,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  AspectRatio,
  Icon,
  Flex,
  TableContainer,
  Table,
  TableCaption,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  GridItem,
} from "@chakra-ui/react";
import { keyframes } from "@emotion/react";

import convertToPersianNumber from "../lib/convertPersianNumber";
import {
  IoCheckmark,
  IoDownloadOutline,
  IoBandageOutline,
  IoCheckmarkDoneSharp,
  IoPlayOutline,
  IoPlay,
  IoPause,
  IoPhonePortraitOutline,
  IoRepeat,
  IoRefresh,
  IoVideocamOutline,
  IoCloudUploadOutline,
  IoWifiOutline,
  IoCopyOutline,
  IoCheckmarkDoneOutline,
} from "react-icons/io5";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdLocate } from "react-icons/io";
import { Link } from "react-router-dom";
import Player from "../players";
import moment from "jalali-moment";
import { getApi } from "../lib/api";
import axios from "axios";
import useMutation from "swr/mutation";
import ReactPlayer from "react-player";
import Player1 from "../player1";
import useSWR from "swr";
import { BASE_URL } from "../../api";
import { FaArrowsRotate, FaPerson } from "react-icons/fa6";
import { FaGlasses, FaHatCowboy, FaMobileAlt, FaPenAlt } from "react-icons/fa";
import BoundingPlayer from "../player/boundingPlayer";
import { FaDisplay } from "react-icons/fa6";
import _, { replace } from "lodash";
import { getConfig } from "../../config";
import { MdLocationOn, MdOutlineSms } from "react-icons/md";
import MapWithAccordion from "../ui/MapWithAccordion";
import MapWithAccordionOffline from "../ui/MapWithAccordianOffline";
import useSWRMutation from "swr/mutation";
import flvjs from "flv.js";
import { BsPersonVideo } from "react-icons/bs";
import SmsModal from "../sms/smsModal";
import { CiWifiOff } from "react-icons/ci";
import { LuCloudUpload } from "react-icons/lu";
import { RiMailSendLine } from "react-icons/ri";
import { GiCctvCamera } from "react-icons/gi";

const ripple = keyframes`
  0% { transform: scale(0.8); opacity: 1; }
  70% { transform: scale(2.5); opacity: 0; }
  100% { opacity: 0; }
`;

const createConfirm = (url, { arg: { id, ...data } = {} } = {}) => {
  const api = getApi();
  api.patch(url + (id ? `?video_id=${id}` : ""), null, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const createConfirmContention = (
  url,
  { arg: { id, contention, ...data } = {} } = {}
) => {
  const api = getApi();
  api.patch(
    url + (id ? `?video_id=${id}&is_contention=${contention}` : ""),
    null,
    {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
      },
    }
  );
};

const postRequest = (
  url,
  { arg: { media_path, media_id, stream_id, ...data } }
) => {
  // console.log(media_path, sql_id, stream_id)
  const api = getApi();
  api.post(
    url +
      `?media_path=${media_path}&media_id=${media_id}&stream_id=${stream_id}`,
    null,
    {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
      },
    }
  );
};

const deleteRequest = (url, { arg: { media_id } }) => {
  const api = getApi();
  return api.delete(url + (media_id ? `?media_id=${media_id}` : ""), {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const updateRequest = async (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.put(url + id, data, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};
const getFetcher = async (url, { arg: { stream_id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.get(url + `?stream_id=${stream_id}`, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const processDic = {
  pending: ["در صف", "yellow"],
  processing: ["در حال پردازش", "yellow"],
  completed: ["تکمیل شده", "green"],
  failed: ["ناموفق", "red"],
  face_not_detected: ["چهره شناسایی نشد", "red"],
};

const processDic2 = {
  preparing: ["در حال پردازش", "yellow"],
  stopped: ["متوقف شده", "red"],
  stopping: ["درحال توقف", "orange"],
  starting: ["در حال اجرا شدن", "green"],
  running: ["درحال اجرا", "green"],
  failed: ["خطا", "red"],
};

const status = [
  { pending: "درصف" },
  { processing: "در حال پردازش" },
  { completed: "تکمیل شده" },
  { failed: "خطا" },
  { all: "همه" },
];

const cameraTypes = {
  موبایل: FaMobileAlt,
  عینک: FaGlasses,
  کلاه: FaHatCowboy,
  ماژیک: FaPenAlt,
};

const CameraCard = ({
  type,
  item,
  dataUser,
  src,
  id,
  setFilters,
  filters,
  onOpen,
  mutate,
}) => {
  const toast = useToast();
  const [key, setKey] = useState(0);

  const {
    trigger: triggerDelete,
    isMutating: isMutatingDelete,
    isLoading: isLoadingDelete,
  } = useMutation(`/v2/stream/delete_media`, deleteRequest, {
    onSuccess(data, key, config) {
      toast({
        title: "موفق.",
        description: "ویدئو با موفقیت حذف شد  .",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
    },
  });

  const { trigger: triggerRestart } = useSWRMutation(
    `/v2/stream/restart_stream`,
    getFetcher
  );

  const { trigger: triggerCameraUpdate, isLoading: isLoadingUpdate } =
    useMutation("/v2/stream/", updateRequest, {
      onSuccess: () => {
        toast({
          description: "دوربین با موفقیت ویرایش شد.",
          position: "top-right",
          duration: 3000,
          isClosable: true,
          variant: "subtle",
        });
        mutate();
      },
    });

  const {
    trigger: confirmArchive,
    isMutating: isConfirmArchive,
    isLoading: isConfirmDelete,
  } = useMutation(`/v2/stream/confirm_video`, createConfirm, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "ویدئو تایید شد  .",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
    },
  });
  const {
    trigger: contentionArchive,
    isMutating: isMutatingContention,
    isLoading: isLoadingContention,
  } = useMutation(`/v2/stream/contention_video`, createConfirmContention, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "ویدئو ثبت شد.",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
    },
  });

  const {
    trigger: triggerPriority,
    isMutating: isMutatingPriority,
    isLoading: isLoadingPriority,
  } = useMutation(`/v2/analyze/force_video_analyze`, postRequest, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "ویدئو با موفقیت در صف آنالیز قرار گرفت  .",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
    },
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setKey((prevKey) => prevKey + 1);
    }, 5000);

    return () => clearTimeout(timer);
  }, [key]);

  const handleConfirm = (id) => {
    confirmArchive({ id });
  };

  const handlePriority = ({ media_path, sql_id, stream_id }) => {
    triggerPriority({
      media_path: media_path,
      media_id: sql_id,
      stream_id: stream_id,
    });
  };
  const handleDelete = (e) => {
    triggerDelete({ media_id: e });
  };

  const handleContention = (e, contention) => {
    contentionArchive({ id: e, contention });
  };

  const {
    isOpen: isOpenMap,
    onOpen: onOpenMap,
    onClose: onCloseMap,
  } = useDisclosure();
  const {
    isOpen: isOpenSms,
    onOpen: onOpenSms,
    onClose: onCloseSms,
  } = useDisclosure();

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [coordinate, setCoordinate] = useState({
    lat: 50.861383,
    lng: 34.61964,
  });

  const [rotate, setRotate] = useState(item?.device_info?.rotate);

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);

  const handleRotate = () => {
    setRotate(rotate + 90);
  };

  useEffect(() => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!item?.media_path) return;
    if (!videoRef.current) return; // <--- IMPORTANT

    const url =
      getConfig()?.CDN_BASE_URL +
      _?.replace(item?.media_path, getConfig()?.CDN_BASE_URL, "");
    const isFlv = url.toLowerCase().endsWith(".flv");

    if (isFlv && flvjs.isSupported()) {
      const player = flvjs.createPlayer({ type: "flv", url });

      player.attachMediaElement(videoRef.current);
      player.load();

      return () => player.destroy();
    } else {
      // Handle mp4
      videoRef.current.src = url;
    }
  }, [item?.media_path, videoRef.current]);

  function toHHMMSS(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const hoursString = hours.toString().padStart(2, "0");
    const minutesString = minutes.toString().padStart(2, "0");
    const secondsString = seconds.toString().padStart(2, "0");

    return `${hoursString}:${minutesString}:${secondsString}`;
  }

  const handleAddStream = (item, status) => {
    triggerCameraUpdate({ is_streaming: !status, id: item?.id });
    if (!status) {
      localStorage.setItem("live_stream", item?.id);
    }
  };

  const handleOpenMap = (lat, lng) => {
    setCoordinate({ lat: lat, lng: lng });
    onOpenMap();
  };
  const handleClickRefresh = (id) => {
    triggerRestart({ stream_id: id });
  };

  const handleCopy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      console.log("Copied:", value);
      toast({
        position: "bottom-left",
        render: () => (
          <Box color="white" p={3} bg="blue.500">
            کپی با موفقیت انجام شد.
          </Box>
        ),
      });
      // Optional: Show toast
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  return (
    <VStack
      position="relative"
      spacing={1}
      align="stretch"
      borderRadius="15px"
      bg={filters?.camera_selected == item?.id ? "blue.200" : "white"}
      onClick={() => setFilters({ camera_selected: item?.id })}
      transition="all 0.2s"
      // shadow="sm"
      _hover={{
        shadow: "md",
        transform: "translateY(-2px)",
        cursor: "pointer",
        zIndex: "1",
        p: "0px",
      }}
      role="group"
      height={type == "entezami" ? "auto" : "350px"}
      p={item?.progress_percent && "2px"}
      border={item?.progress_percent == null ? `1px solid #EEEEEE` : "none"} // fallback border
      borderColor={
        item?.progress_percent == null
          ? `${
              type == "entezami"
                ? filters?.camera_selected == item?.id
                  ? "blue"
                  : "gray"
                : processDic?.[item?.status]?.[1]
            }.300`
          : "gray"
      } // fallback border
      _before={
        item?.progress_percent != null
          ? {
              content: '""',
              position: "absolute",
              inset: 0,
              borderRadius: "15px",
              padding: "2px", // border width
              background: `conic-gradient(
      #90CAF9 ${item.progress_percent}%, 
      rgba(0,0,0,0.1) 0
    )`,
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              pointerEvents: "none",
            }
          : undefined
      }
    >
      {type == "entezami" && (
        <VStack h={"100%"} gap={0}>
          <Box
            bg="white"
            borderColor="gray.200"
            borderRadius="15px"
            borderBottomRadius={0}
            w={"100%"}
          >
            <Player src={item?.hls_url} width="100%" />
          </Box>
          <VStack
            w={"100%"}
            alignItems={"start"}
            justifyContent={"space-between"}
            p={2}
            height={"100%"}
          >
            <VStack align="start" spacing={2} px={2} height={"100%"} w={"100%"}>
              <HStack w={"100%"} justifyContent={"space-between"}>
                <HStack gap={0}>
                  <Badge shadow={"sm"}>{item?.province}</Badge>
                  <Text>-</Text>
                  <Badge shadow={"sm"}>{item?.city}</Badge>
                  <Text>-</Text>
                  <Badge shadow={"sm"}>{item?.street?.label}</Badge>
                  <Text>-</Text>
                  <Badge shadow={"sm"}>{item?.leader_group?.label}</Badge>
                </HStack>

                <Text fontWeight={"bold"}>
                  {item?.accessory_type ? `- ` : ""}
                </Text>
                {item?.kind == "1" || item?.kind == "2" ? (
                  item?.accessory_icon ? (
                    <Box
                      dangerouslySetInnerHTML={{
                        __html: item?.accessory_icon
                          .replace(/width="[^"]*"/, `width="20px"`)
                          .replace(/height="[^"]*"/, `height="20px"`),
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
                          <circle cx="256" cy="445.373" r="17.512" />
                        </g>
                      </g>
                    </svg>
                  )
                ) : (
                  ""
                )}
                <HStack>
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
                        shadow={"sm"}
                        icon={<MdLocationOn />}
                        onClick={(e) =>
                          handleOpenMap(
                            item?.lat || 50.861383,
                            item?.lng || 34.61964
                          )
                        }
                      />
                    </Tooltip>
                    <Tooltip label="ارسال پیامک">
                      <IconButton
                        shadow={"sm"}
                        icon={<MdOutlineSms />}
                        onClick={(e) => {
                          setFilters({ stream_selected: item?.id });
                          onOpenSms();
                        }}
                      />
                    </Tooltip>
                  </ButtonGroup>
                </HStack>
              </HStack>
              <HStack w={"100%"} justifyContent={"space-between"}>
                <Text
                  color="gray.800"
                  fontWeight={"bold"}
                  fontSize={"md"}
                  noOfLines={1}
                >
                  {item?.name_1}
                </Text>
                <HStack>
                  <Badge shadow={"sm"}>
                    شناسه دوربین:
                    {item?.id}
                  </Badge>
                </HStack>
              </HStack>
              <HStack w={"100%"} justifyContent={"space-between"}>
                <HStack>
                  {item?.is_good ? (
                    <Badge colorScheme="green" shadow={"sm"}>
                      مناسب
                    </Badge>
                  ) : (
                    <Badge colorScheme="red" shadow={"sm"}>
                      نامناسب
                    </Badge>
                  )}
                  {item?.explain?.label && (
                    <Badge shadow={"sm"}>{item?.explain?.label || ""}</Badge>
                  )}
                  <Badge
                    colorScheme={item?.is_stat_ok ? "green" : "red"}
                    shadow={"sm"}
                  >
                    ai
                  </Badge>
                  <Badge
                    shadow={"sm"}
                    colorScheme={item?.is_stream_manager_ok ? "green" : "red"}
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
                  <Box position="relative" ml={"10px"}>
                    <Box
                      position="absolute"
                      top="50%"
                      left="50%"
                      transform="translate(-50%, -50%)"
                      w="10px"
                      h="10px"
                      bg={item?.is_stream_manager_ok ? "green" : "red"}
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
                        item?.is_stream_manager_ok ? "green" : "red"
                      }`}
                      borderRadius="full"
                      animation={`${ripple} 2s infinite ease-out`}
                    />
                  </Box>
                </HStack>
              </HStack>
              <HStack
                spacing={2}
                color="gray.500"
                fontSize="sm"
                alignItems="center"
              ></HStack>
              {/* <HStack
                spacing={2}
                color="gray.500"
                fontSize="sm"
                alignItems="center"
              >
                <Text>وضعیت استریم:</Text>
                <Badge colorScheme="yellow">
                  {processDic2?.[item?.stream_manager_status]?.[0]}
                </Badge>
                <IconButton
                  icon={<IoRefresh />}
                  onClick={(e) => handleClickRefresh(item?.id)}
                  variant={"ghost"}
                />
              </HStack> */}
              {item?.stream_manager_node && (
                <HStack
                  spacing={2}
                  color="gray.500"
                  fontSize="sm"
                  alignItems="center"
                >
                  <Text>سرور:</Text>
                  <Badge colorScheme="yellow">
                    {item?.stream_manager_node}
                  </Badge>
                </HStack>
              )}
              {item?.stream_manager_node && (
                <HStack
                  spacing={2}
                  color="gray.500"
                  fontSize="sm"
                  alignItems="center"
                >
                  <Text>شناسه:</Text>
                  <Badge colorScheme="yellow">{item?.id}</Badge>
                </HStack>
              )}
            </VStack>
            <HStack w={"100%"} alignItems={"center"} justifyContent={"center"}>
              <Button
                border={"1px"}
                borderColor={"gray.200"}
                colorScheme={item?.is_streaming ? "blue" : "gray"}
                onClick={(e) => handleAddStream(item, item?.is_streaming)}
                leftIcon={<FaDisplay />}
                w={"100%"}
                borderBottomRadius={"10px"}
                shadow={"sm"}
              >
                پردازش برخط
              </Button>
            </HStack>
          </VStack>
        </VStack>
      )}
      {type == "archive" && (
        <div style={{ position: "relative", width: "100%", maxWidth: "100%" }}>
          <div
            style={{
              width: "100%",
              height: "auto",
              transform: `rotate(${rotate}deg)`,
              transformOrigin: "center center",
              position: "relative",
            }}
          >
            {/* <Icon as={BsPersonVideo} position={'absolute'} left={0} fontSize={'25px'}/> */}

            {item?.kind == "video" ? (
              <video
                ref={videoRef}
                controls
                style={{ width: "300px", height: "240px", marginRight: "20px" }}
              />
            ) : (
              <Center height={"100%"}>
                <Image
                  src={
                    getConfig()?.CDN_BASE_URL +
                    _?.replace(item?.media_path, getConfig()?.CDN_BASE_URL, "")
                  }
                  height={"250px"}
                  w={"100%"}
                  borderTopRadius={"15px"}
                />
              </Center>
            )}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "10px",
              width: "100%",
            }}
          ></div>
        </div>
      )}

      {type == "mobile" && (
        <Player src={`${getConfig()?.HLS_BASE_LIVE}${item?.camera_id}.m3u8`} />
      )}
      {type == "external" && <img width={"300"} height={"230"} id={id} />}
      {type == "tagged" && <BoundingPlayer item={item} />}

      {type == "image" && (
        <Box position={"relative"}>
          <Image
            src={
              getConfig()?.CDN_BASE_URL +
              `bina/camera-thumbs/${item}.jpg?${key}`
            }
            width={"100%"}
            height={"350px"}
            id={item}
          />
          <IconButton
            icon={<IoPlayOutline />}
            position={"absolute"}
            top={"50%"}
            left={0}
            right={0}
            bottom={0}
            variant={"ghost"}
            color={"white"}
            fontSize={"50px"}
            onClick={(e) => {
              setFilters({ stream_id: item });
              onOpen();
            }}
            _hover={{ backgroundColor: "none" }}
            _active={{ backgroundColor: "none" }}
          />
        </Box>
      )}
      {(type == "archive" || type == "tagged") && (
        <VStack w={"100%"} h={"auto"} justifyContent={"start"}>
          <VStack w={"100%"} position={"relative"}>
            <VStack
              w={"100%"}
              alignItems={"start"}
              sx={{
                borderTop: "0.2px solid",
                borderColor: "gray",
              }}
              position={"absolute"}
              color={"white"}
              px={"10px"}
              pt={"5px"}
              backdropFilter={"blur(8px)"}
              background="rgba(76, 80, 74, 0.23)"
              top={type == "tagged" ? "-50px" : "-120px"}
              transition="all 0.3s ease"
              _groupHover={{
                top: item?.kind == "video" ? "45px" : "-20px", // collapse height
                opacity: 1, // fade out
                backgroundColor: "white",
                color: "black",
              }}
              borderTopRadius={"10px"}
              justifyContent={"start"}
            >
              {/* {item?.kind == "video" && (
                <HStack
                  w={"100%"}
                  justifyContent={"space-between"}
                  position={"relative"}
                  display={"none"}
                  _groupHover={{ display: "flex" }}
                >
                  <input
                    type="range"
                    min="0"
                    max={duration}
                    value={currentTime}
                    step="0.1"
                    style={{ width: "100%" }}
                  />
                  <Text
                    fontWeight={"bold"}
                    fontSize={"xs"}
                    position={"absolute"}
                    top={"-30px"}
                    right={"0px"}
                  >
                    {toHHMMSS(item?.duration)}
                  </Text>
                  <Text>{toHHMMSS(duration)}</Text>
                  <HStack
                    w={"100%"}
                    justifyContent={"end"}
                    position={"relative"}
                    alignItems={"end"}
                  >
                    <HStack>
                      {!isPlaying ? (
                        <IconButton
                          icon={<IoPlay />}
                          onClick={handlePlay}
                          shadow={"sm"}
                        />
                      ) : (
                        <IconButton
                          icon={<IoPause />}
                          onClick={handlePause}
                          shadow={"sm"}
                        />
                      )}
                      <IconButton
                        icon={<FaArrowsRotate />}
                        onClick={handleRotate}
                        shadow={"sm"}
                      />
                    </HStack>
                  </HStack>
                </HStack>
              )} */}
              <HStack w={"100%"} justifyContent={"space-between"}>
                <HStack
                  w={"100%"}
                  alignItems={"start"}
                  justifyContent={"start"}
                  fontWeight={"bold"}
                >
                  <Text fontSize={"xs"} align={"justify"}>
                    نام عامل:
                  </Text>
                  <Text fontSize={"xs"} textAlign={"start"}>
                    {item?._bina_agent}
                  </Text>
                </HStack>

                {item?.description ? (
                  item?.description == "upload_video" ||
                  item?.description == "upload_image" ? (
                    <HStack>
                      {" "}
                      <Badge
                        colorScheme="blue"
                        fontSize={"md"}
                        shadow={"sm"}
                        borderRadius={"5px"}
                      >
                        <IoCloudUploadOutline fontSize={"25px"} />
                      </Badge>
                      <Badge
                        colorScheme="blue"
                        fontSize={"md"}
                        shadow={"sm"}
                        borderRadius={"5px"}
                      >
                        <CiWifiOff fontSize={"25px"} />
                      </Badge>
                    </HStack>
                  ) : item?.description == "offline_video" ||
                    item?.description == "offline_image" ? (
                    <HStack gap={"5px"}>
                      <Tooltip label={"ارسال شده"}>
                        <Badge
                          colorScheme="blue"
                          fontSize={"md"}
                          shadow={"sm"}
                          borderRadius={"5px"}
                        >
                          <RiMailSendLine fontSize={"25px"} />
                        </Badge>
                      </Tooltip>
                      <Tooltip label="آفلاین">
                        <Badge
                          colorScheme="blue"
                          fontSize={"md"}
                          shadow={"sm"}
                          borderRadius={"5px"}
                        >
                          <CiWifiOff fontSize={"25px"} />
                        </Badge>
                      </Tooltip>
                    </HStack>
                  ) : (
                    <Tooltip label="آفلاین">
                      <Badge
                        colorScheme="blue"
                        fontSize={"md"}
                        shadow={"sm"}
                        borderRadius={"5px"}
                      >
                        <CiWifiOff />
                      </Badge>
                    </Tooltip>
                  )
                ) : (
                  <HStack gap={"15px"} w={"50px"} justifyContent={"end"}>
                    <Tooltip label="آنلاین">
                      <Box position="relative">
                        <Box
                          position="absolute"
                          top="50%"
                          left="50%"
                          transform="translate(-50%, -50%)"
                          w="10px"
                          h="10px"
                          bg="green.400"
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
                          border="2px solid green"
                          borderRadius="full"
                          animation={`${ripple} 2s infinite ease-out`}
                        />
                      </Box>
                    </Tooltip>
                    <Tooltip label={"ارسال شده"}>
                      <Badge
                        colorScheme="blue"
                        fontSize={"md"}
                        shadow={"sm"}
                        borderRadius={"5px"}
                      >
                        <RiMailSendLine fontSize={"25px"} />
                      </Badge>
                    </Tooltip>
                  </HStack>
                )}

                {item?.kind == "video" ? (
                  <Tooltip label={"دوربین"}>
                    {" "}
                    <Badge
                      colorScheme="blue"
                      shadow={"sm"}
                      borderRadius={"5px"}
                    >
                      <IoVideocamOutline fontSize={"25px"} />
                    </Badge>
                  </Tooltip>
                ) : (
                  <Tooltip label={"تصویر"}>
                    {" "}
                    <Badge
                      colorScheme="blue"
                      shadow={"sm"}
                      borderRadius={"5px"}
                    >
                      <BsPersonVideo fontSize={"25px"} />
                    </Badge>
                  </Tooltip>
                )}

                {item?.camera_type == "موبایل" ? (
                  <Tooltip label="موبایل">
                    <Badge
                      colorScheme="blue"
                      fontSize={"md"}
                      shadow={"sm"}
                      borderRadius={"5px"}
                      p={"3px"}
                    >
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
                            <circle cx="256" cy="445.373" r="17.512" />
                          </g>
                        </g>
                      </svg>
                    </Badge>
                  </Tooltip>
                ) : (
                  item?.accessory?.type?.icon && (
                    <Badge
                      colorScheme="blue"
                      fontSize={"md"}
                      shadow={"sm"}
                      borderRadius={"5px"}
                      p={"3px"}
                    >
                      <Flex align="center">
                        <Box
                          w="24px"
                          h="24px"
                          __css={{
                            svg: {
                              width: "100%",
                              height: "100%",
                              color: "black",
                            },
                          }}
                          dangerouslySetInnerHTML={{
                            __html: item?.accessory?.type?.icon,
                          }}
                        />
                      </Flex>
                    </Badge>
                  )
                )}
              </HStack>
              {item?.status && (
                <HStack
                  w={"100%"}
                  alignItems={"start"}
                  justifyContent={"start"}
                  position={"absolute"}
                  top={"-30px"}
                  right={"10px"}
                >
                  {/* <Text color={'black'} w={'150px'} textAlign={'start'} fontSize={'xs'}>وضعیت:</Text> */}
                  <Badge
                    colorScheme={processDic?.[item?.status]?.[1]}
                    fontSize={"md"}
                    variant={"outline"}
                    borderRadius={"7px"}
                  >
                    {processDic?.[item?.status]?.[0]}
                  </Badge>
                </HStack>
              )}
              <VStack w={"100%"} alignItems={"start"} justifyContent={"start"}>
                <HStack w={"100%"} justifyContent={"space-between"}>
                  <HStack>
                    <Text fontSize={"xs"}>شماره تلفن:</Text>
                    <Text fontSize={"xs"}>{item?.phone_number}</Text>
                    <Icon
                      as={IoCopyOutline}
                      fontSize={"15px"}
                      onClick={(e) => handleCopy(item?.phone_number)}
                    />
                  </HStack>
                </HStack>
                <HStack>
                  <HStack>
                    <Text fontSize={"xs"}>
                      شناسه {item?.kind == "video" ? "ویدئو" : "تصویر"}:
                    </Text>
                    <Text fontSize={"xs"}>{item?.id}</Text>
                    <Icon
                      as={IoCopyOutline}
                      fontSize={"15px"}
                      onClick={(e) => handleCopy(item?.id)}
                    />
                  </HStack>
                  <HStack>
                    <Badge shadow={"sm"} borderRadius={"5px"}>
                      شناسه دوربین:
                      {item?.bina_stream_id || item?._bina_camera?.id}
                    </Badge>
                    <Icon
                      as={IoCopyOutline}
                      fontSize={"15px"}
                      onClick={(e) =>
                        handleCopy(
                          item?.bina_stream_id || item?._bina_camera?.id
                        )
                      }
                    />
                  </HStack>
                </HStack>

                <HStack>
                  <Text fontSize={"xs"}>زمان بارگذاری:</Text>
                  <Text fontSize={"xs"}>
                    {item?.created_at &&
                      convertToPersianNumber(
                        moment(item?.created_at).format("HH:mm:ss_jYYYY/jM/jD")
                      )}
                  </Text>
                </HStack>
                {type == "tagged" && (
                  <Stack
                    w={"100%"}
                    alignItems={"center"}
                    position={"absolute"}
                    bottom={"10px"}
                    display={"none"}
                    _groupHover={{ display: "block" }}
                  >
                    <Button
                      variant={"outline"}
                      color={"blue.500"}
                      borderColor={"blue.500"}
                      _hover={{ backgroundColor: "none" }}
                      as={Link}
                      to={`/frame/${item?.id}`}
                    >
                      نمایش فریم ها
                    </Button>
                  </Stack>
                )}
                <HStack>
                  <Text fontSize={"xs"}>زمان شروع آنالیز:</Text>
                  <Text fontSize={"xs"}>
                    {convertToPersianNumber(
                      item?.analyzed_at &&
                        moment(item?.analyzed_at).format("HH:mm:ss_jYYYY/jM/jD")
                    )}
                  </Text>
                </HStack>
              </VStack>
              {/* {item?.progress_percent != null && <Progress value={item?.progress_percent} w={'calc( 100% - 0px )'} size='xs' borderRadius={'5px'} zIndex={'9'} bottom={'-6px'} />} */}
              {type == "archive" && (
                <Badge color={"black"} fontSize={"xs"}>
                  {status?.[item?.status]}
                </Badge>
              )}
            </VStack>
            {type != "tagged" ? (
              <VStack w={"100%"} position={"relative"} px={"10px"} top={"15px"}>
                <Grid
                  templateColumns={"repeat(3 ,1fr)"}
                  w={"100%"}
                  gap={2}
                  transition="all 0.3s ease"
                  _groupHover={{
                    color: "red",
                    position: "absolute",
                    top: item?.kind == "video" ? "155px" : "93px",
                    px: "10px",
                    bgColor: "white",
                    zIndex: "99999",
                    pb: "10px",
                    borderBottomRadius: "10px",
                    borderBottom: "1px",
                    borderColor: "gray.400",
                  }}
                >
                  <Button
                    size={"sm"}
                    leftIcon={
                      <IoCheckmarkDoneSharp
                        r={`${
                          item.viewed_at && !item.deleted_at
                            ? "#1cd440"
                            : "blue.500"
                        }`}
                      />
                    }
                    onClick={() =>
                      handlePriority({
                        stream_id: item?.elastic_id,
                        sql_id: item?.id,
                        media_path: item?.media_path,
                      })
                    }
                    shadow={"sm"}
                    borderRadius={"10px"}
                  >
                    {" "}
                    پردازش سریع
                  </Button>
                  <Button
                    size={"sm"}
                    leftIcon={
                      <IoCheckmark
                        color={`${
                          item.viewed_at && !item.deleted_at
                            ? "#1cd440"
                            : "blue.500"
                        }`}
                      />
                    }
                    onClick={() => handleConfirm(item?.id)}
                    shadow={"sm"}
                    borderRadius={"10px"}
                  >
                    تایید
                  </Button>
                  <Button
                    size={"sm"}
                    leftIcon={<AiOutlineDelete />}
                    onClick={(e) => handleDelete(item?.id)}
                    shadow={"sm"}
                    borderRadius={"10px"}
                  >
                    حذف
                  </Button>
                  <Button
                    size={"sm"}
                    leftIcon={<IoDownloadOutline />}
                    onClick={() =>
                      window.open(getConfig()?.CDN_BASE_URL + item?.media_path)
                    }
                    shadow={"sm"}
                    borderRadius={"10px"}
                  >
                    دانلود
                  </Button>
                  <Button
                    size={"sm"}
                    leftIcon={<IoBandageOutline />}
                    onClick={(e) =>
                      handleContention(
                        item?.id,
                        `${item.contention ? "false" : "true"}`
                      )
                    }
                    shadow={"sm"}
                    borderRadius={"10px"}
                  >
                    درگیری
                  </Button>
                  <Link
                    to={`/show_loc/video_idsplit${item._id}`}
                    target="_blank"
                  >
                    <Button
                      size={"sm"}
                      leftIcon={<IoMdLocate />}
                      w={"100%"}
                      shadow={"sm"}
                      borderRadius={"10px"}
                    >
                      مکان
                    </Button>
                  </Link>
                </Grid>
              </VStack>
            ) : (
              <></>
            )}
          </VStack>
        </VStack>
      )}
      {(type == "mobile" || type == "image") && (
        <VStack w={"100%"} p={4}>
          <HStack w={"100%"} alignItems={"start"} justifyContent={"start"}>
            <Text color={"black"}>نام عامل:</Text>
            <Text color={"black"}>{item?.full_name}</Text>
          </HStack>
          <VStack w={"100%"} alignItems={"start"} justifyContent={"start"}>
            <Text textColor={"black"} fontSize={"xs"}>
              اطلاعات عامل:
            </Text>
            <Text textColor={"black"} fontSize={"xs"} pr={"10px"}>
              {item?.phone_number + " | " + item?.camera_id}
            </Text>
          </VStack>
        </VStack>
      )}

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

      <SmsModal
        onOpen={onOpenSms}
        onClose={onCloseSms}
        isOpen={isOpenSms}
        filters={filters}
        setFilters={setFilters}
      />
    </VStack>
  );
};

export default CameraCard;
