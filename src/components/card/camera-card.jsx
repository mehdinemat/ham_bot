import React, { useEffect, useRef, useState } from 'react'
import { Card, CardHeader, CardBody, CardFooter, Image, Stack, Heading, Text, Divider, ButtonGroup, Button, VStack, HStack, IconButton, useToast, Box, Tooltip, Grid, Slider, SliderTrack, SliderFilledTrack, SliderThumb, Center, Progress, Spinner, Badge, Popover, PopoverTrigger, PopoverContent, PopoverArrow, PopoverCloseButton, PopoverHeader, PopoverBody, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, ModalBody, ModalFooter, useDisclosure } from '@chakra-ui/react'
import convertToPersianNumber from '../lib/convertPersianNumber'
import { IoCheckmark, IoDownloadOutline, IoBandageOutline, IoCheckmarkDoneSharp, IoPlayOutline, IoPlay, IoPause, IoPhonePortraitOutline, IoRepeat, IoRefresh } from "react-icons/io5";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdLocate } from "react-icons/io";
import { Link } from 'react-router-dom';
import Player from '../players'
import moment from 'jalali-moment';
import { getApi } from '../lib/api';
import axios from 'axios';
import useMutation from 'swr/mutation'
import ReactPlayer from 'react-player';
import Player1 from '../player1';
import useSWR from 'swr';
import { BASE_URL } from '../../api';
import { FaArrowsRotate } from 'react-icons/fa6';
import { FaGlasses, FaHatCowboy, FaPenAlt } from 'react-icons/fa';
import BoundingPlayer from '../player/boundingPlayer';
import { FaDisplay } from "react-icons/fa6";
import _, { replace } from 'lodash';
import { getConfig } from '../../config';
import { MdLocationOn } from 'react-icons/md';
import MapWithAccordion from '../ui/MapWithAccordion';
import useSWRMutation from 'swr/mutation';


const createConfirm = (url, { arg: { id, ...data } = {} } = {}) => {
  const api = getApi();
  api.patch(url + (id ? `?video_id=${id}` : ''), null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })

}

const createConfirmContention = (url, { arg: { id, contention, ...data } = {} } = {}) => {
  const api = getApi();
  api.patch(url + (id ? `?video_id=${id}&is_contention=${contention}` : ''), null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })

}

const postRequest = (url, { arg: { media_path, media_id, stream_id, ...data } }) => {
  // console.log(media_path, sql_id, stream_id)
  const api = getApi();
  api.post(url + `?media_path=${media_path}&media_id=${media_id}&stream_id=${stream_id}`, null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const deleteRequest = (url, { arg: { media_id } }) => {
  const api = getApi();
  return api.delete(url + (media_id ? `?media_id=${media_id}` : ''), {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const updateRequest = async (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.put(url + id, data, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker'),
    },
  });
};
const getFetcher = async (url, { arg: { stream_id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.get(url + `?stream_id=${stream_id}`, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker'),
    },
  });
};

const processDic = {
  "pending": ["در صف", 'yellow'],
  "processing": ["در حال پردازش", 'yellow'],
  "completed": ["تکمیل شده", 'green'],
  "failed": ["ناموفق", 'red'],
  "face_not_detected": ["چهره شناسایی نشد", 'red']
}

const processDic2 = {
  "preparing": ["در حال پردازش", 'yellow'],
  "stopped": ["متوقف شده", 'red'],
  "stopping": ["درحال توقف", 'orange'],
  "starting": ["در حال اجرا شدن", 'green'],
  "running": ["درحال اجرا", 'green'],
  "failed": ["خطا", 'red'],
}

const status = [
  { pending: 'درصف' }, { processing: 'در حال پردازش' }, { completed: 'تکمیل شده' }, { failed: 'خطا' }, { all: 'همه' }
]


const CameraCard = ({ type, item, dataUser, src, id, setFilters, onOpen, mutate }) => {
  console.log(item)
  const toast = useToast()
  const [key, setKey] = useState(0); // key used to force re-render
  console.log(item?.frames_labels_url)
  const { trigger: triggerDelete, isMutating: isMutatingDelete, isLoading: isLoadingDelete } = useMutation(`/v2/stream/delete_media`, deleteRequest, {
    onSuccess(data, key, config) {
      toast({
        title: 'موفق.',
        description: "ویدئو با موفقیت حذف شد  .",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    },
  })

  const { trigger: triggerRestart } = useSWRMutation(`/v2/stream/restart_stream`, getFetcher)

  const { trigger: triggerCameraUpdate, isLoading: isLoadingUpdate } = useMutation('/v2/stream/', updateRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "دوربین با موفقیت ویرایش شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      mutate()
    }
  })


  const { trigger: confirmArchive, isMutating: isConfirmArchive, isLoading: isConfirmDelete } = useMutation(`/v2/stream/confirm_video`, createConfirm, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "ویدئو تایید شد  .",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }
  })
  const { trigger: contentionArchive, isMutating: isMutatingContention, isLoading: isLoadingContention } = useMutation(`/v2/stream/contention_video`, createConfirmContention, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "ویدئو ثبت شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }
  })

  const { trigger: triggerPriority, isMutating: isMutatingPriority, isLoading: isLoadingPriority } = useMutation(`/v2/analyze/force_video_analyze`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "ویدئو با موفقیت در صف آنالیز قرار گرفت  .",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      setKey(prevKey => prevKey + 1);
    }, 5000);

    return () => clearTimeout(timer);
  }, [key]);

  const handleConfirm = (id) => {
    confirmArchive({ id })
  }

  const handlePriority = ({ media_path, sql_id, stream_id }) => {
    triggerPriority({ media_path: media_path, media_id: sql_id, stream_id: stream_id })
  }
  const handleDelete = e => {
    triggerDelete({ media_id: e })
  }

  const handleContention = (e, contention) => {
    contentionArchive({ id: e, contention })
  }


  const { isOpen: isOpenMap, onOpen: onOpenMap, onClose: onCloseMap } = useDisclosure()

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [coordinate, setCoordinate] = useState({ lat: 50.861383, lng: 34.619640 })

  const [rotate, setRotate] = useState(item?.device_info?.rotate)

  const handlePlayPause = () => {
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };



  const handleTimeUpdate = () => {
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleDuration = (duration) => {
    setDuration(duration);
    console.log('Video duration:', duration);
  };

  const handlePlay = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);

  const handleRotate = () => {
    setRotate(rotate + 90)
  }

  const handleProgress = (state) => {
    setCurrentTime(state.playedSeconds);
    console.log('Current time:', state.playedSeconds);
  };

  useEffect(() => {
    console.log(duration, currentTime)
  }, [duration, currentTime])

  function toHHMMSS(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const hoursString = hours.toString().padStart(2, '0');
    const minutesString = minutes.toString().padStart(2, '0');
    const secondsString = seconds.toString().padStart(2, '0');

    return `${hoursString}:${minutesString}:${secondsString}`;
  }

  const handleAddStream = (item, status) => {
    triggerCameraUpdate({ is_streaming: !status, id: item?.id })
    if (!status) {
      localStorage.setItem("live_stream", item?.id)
    }
  }

  const handleOpenMap = (lat, lng) => {
    setCoordinate({ lat: lat, lng: lng })
    onOpenMap()
  }
  const handleClickRefresh = (id) => {
    triggerRestart({ stream_id: id })
  }

  return (
    <VStack
      spacing={3}
      align="stretch"
      borderWidth="1px"
      borderColor="gray.300"
      borderRadius="15px"
      bg="white"
      transition="all 0.2s"
      _hover={{ shadow: 'md', transform: 'translateY(-2px)', cursor: 'pointer' }}
    >
      {type == 'entezami' && <VStack h={'100%'}>
        <Box
          bg="white"
          borderColor="gray.200"
          borderRadius="15px"
          borderBottomRadius={0}
          w={'100%'}
        >
          <Player src={item?.hls_url} width="100%" />
        </Box>
        <VStack w={'100%'} alignItems={'start'} justifyContent={'space-between'} p={2} height={'100%'} >
          <VStack align="start" spacing={2} px={2} pb={2} height={'100%'}>
            <HStack>
              <Text fontWeight="bold" fontSize="lg" color="gray.800">
                {item?.name_1}
              </Text>
              <Text fontWeight={'bold'}>{item?.accessory_type ? `- ` : ''}</Text>
              {(item?.kind == "1" || item?.kind == "2") ? item?.accessory_icon ? <Box
                dangerouslySetInnerHTML={{
                  __html: item?.accessory_icon.replace(/width="[^"]*"/, `width="20px"`)
                    .replace(/height="[^"]*"/, `height="20px"`)
                }} /> : <svg fill="#000000" height="20px" width="20px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 512 512" xml:space="preserve">
                <g>
                  <g>
                    <path d="M365.157,0H146.843c-24.362,0-44.11,19.748-44.11,44.11V467.89c0,24.361,19.748,44.11,44.11,44.11h218.314
			c24.361,0,44.11-19.748,44.11-44.11V44.11C409.267,19.748,389.519,0,365.157,0z M136.051,44.627
			c0.001-5.951,4.612-11.308,10.562-11.308h218.773c5.95,0,10.561,5.358,10.561,11.308v34.227H136.051V44.627z M375.948,468.483
			c0,5.951-4.611,11.308-10.561,11.308H146.613c-5.95,0-10.561-5.358-10.561-11.308v-54.219h239.896V468.483z M375.948,380.946
			H136.052V112.174h239.896V380.946z"/>
                  </g>
                </g>
                <g>
                  <g>
                    <circle cx="256" cy="445.373" r="17.512" />
                  </g>
                </g>
              </svg> : ''}

            </HStack>
            <Text color="gray.600" fontSize="md" noOfLines={1}>
              {item?.name_2}
            </Text>

            <HStack spacing={2} color="gray.500" fontSize="sm" alignItems="center">
              <Tooltip label='نمایش مختصات'>
                <IconButton icon={<MdLocationOn />} onClick={e => handleOpenMap(item?.lat || 50.861383, item?.lng || 34.619640)} />
              </Tooltip>

              <Text>
                {item?.province}، {item?.city}
              </Text>
            </HStack>
            <HStack spacing={2} color="gray.500" fontSize="sm" alignItems="center">
              <Text>وضعیت استریم:</Text>
              <Badge colorScheme='yellow'>
                {
                  processDic2?.[item?.stream_manager_status]?.[0]
                }
              </Badge>
              <IconButton icon={<IoRefresh />} onClick={e => handleClickRefresh(item?.id)} variant={'ghost'} />
            </HStack>
            {item?.stream_manager_node && <HStack spacing={2} color="gray.500" fontSize="sm" alignItems="center">
              <Text>سرور:</Text>
              <Badge colorScheme='yellow'>
                {item?.stream_manager_node}
              </Badge>
            </HStack>}
            {item?.stream_manager_node && <HStack spacing={2} color="gray.500" fontSize="sm" alignItems="center">
              <Text>شناسه:</Text>
              <Badge colorScheme='yellow'>
                {item?.id}
              </Badge>
            </HStack>}
          </VStack>
          <HStack w={'100%'} alignItems={'center'} justifyContent={'center'} >
            <Button border={'1px'} borderColor={'gray.200'} colorScheme={item?.is_streaming ? 'blue' : 'gray'} onClick={e => handleAddStream(item, item?.is_streaming)} leftIcon={<FaDisplay />} w={'100%'} borderBottomRadius={'10px'}>پردازش برخط</Button>
          </HStack>
        </VStack>
      </VStack>
      }
      {type == 'archive' &&
        <div style={{ position: 'relative', width: '300px', maxWidth: '500px', margin: '0 auto' }}>
          <div
            style={{
              width: '100%',
              height: 'auto',
              transform: `rotate(${rotate}deg)`,
              transformOrigin: 'center center',
            }}
          >
            {item?.kind == 'video' ? <ReactPlayer ref={videoRef} onProgress={handleProgress}
              playing={isPlaying} onDuration={handleDuration} width={'300px'} height={'300px'} onTimeUpdate={handleTimeUpdate}

              style={{ width: '100%', height: 'auto' }} url={getConfig()?.CDN_BASE_URL + _?.replace(item?.media_path, getConfig()?.CDN_BASE_URL, '')} /> : <Center height={'100%'}>
              <Image mt={'70px'} src={getConfig()?.CDN_BASE_URL + _?.replace(item?.media_path, getConfig()?.CDN_BASE_URL, '')} height={'200px'} />
            </Center>
            }
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '10px', width: '100%'
            }}
          >
            {item?.kind == 'video' && <HStack w={'100%'} justifyContent={'space-between'} position={'relative'}>
              <input
                type="range"
                min="0"
                max={duration}
                value={currentTime}
                step="0.1"
                style={{ width: '100%' }}
              />
              <Text fontWeight={'bold'} fontSize={'xs'} position={'absolute'} top={'-30px'} right={'0px'}>{toHHMMSS(item?.duration)}</Text>
              <HStack w={'100%'} justifyContent={'end'} position={'relative'} alignItems={'end'}>
                <HStack>
                  {!isPlaying ? <IconButton icon={<IoPlay />} onClick={handlePlay} /> :
                    <IconButton icon={<IoPause />} onClick={handlePause} />}
                  <IconButton icon={<FaArrowsRotate />} onClick={handleRotate} />
                </HStack>
              </HStack>
            </HStack>}

          </div>
        </div>
      }

      {type == 'mobile' && < Player src={`${getConfig()?.HLS_BASE_LIVE}${item?.camera_id}.m3u8`} />}
      {type == 'external' && <img width={'300'} height={'230'} id={id} />}


      {/* {type == 'tagged' && <ReactPlayer width={'100%'} height={'300px'} stopOnUnmount controls url={cdn + item?.proc_path} />} */}
      {type == 'tagged' && <BoundingPlayer item={item} />}



      {type == 'image' && <Box position={'relative'}>
        <Image src={getConfig()?.CDN_BASE_URL + `bina/camera-thumbs/${item}.jpg?${key}`} width={'100%'} height={'350px'} id={item} />
        <IconButton icon={<IoPlayOutline />} position={'absolute'} top={'50%'} left={0} right={0} bottom={0} variant={'ghost'} color={'white'} fontSize={'50px'} onClick={e => {
          setFilters({ stream_id: item })
          onOpen()
        }} _hover={{ backgroundColor: 'none' }} _active={{ backgroundColor: 'none' }} />
      </Box>}
      {(type == 'archive' || type == 'tagged') && <VStack w={'100%'} p={4} h={'auto'} justifyContent={'space-between'}>
        <VStack w={'100%'}>
          <VStack w={'100%'} alignItems={'start'}>
            <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text color={'black'}>نام عامل:</Text>
              <Text color={'black'}>{item?.description}</Text>
            </HStack>
            {item?.progress_percent != null && <HStack w={'100%'} alignItems={'center'} justifyContent={'start'}>
              <Text color={'black'} w={'150px'} fontSize={'xs'} textAlign={'start'}>وضعیت پردازش:</Text>
              <Progress value={item?.progress_percent} w={'100%'} size='md' borderRadius={'5px'} />
              {item?.progress_percent != 100 && <Spinner />}
            </HStack>}
            {item?.status && <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text color={'black'} w={'150px'} textAlign={'start'} fontSize={'xs'}>وضعیت:</Text>
              <Badge colorScheme={processDic?.[item?.status]?.[1]} fontSize={'xs'}>{processDic?.[item?.status]?.[0]}
              </Badge>
            </HStack>}
            <HStack w={'100%'} alignItems={'center'} justifyContent={'start'}>
              <Text textColor={'black'} fontSize={'xs'} >اطلاعات عامل:</Text>
              <Text textColor={'black'} fontSize={'xs'}>{(item?.phone_number || '' + ' | ' + item?.bina_camera_id != null ? item?.bina_camera_id : '' || '')}</Text>
              {item?.device_info?.device_type == 'کلاه' ? <FaHatCowboy fontSize={'20px'} />
                : item?.device_info?.device_type == 'موبایل' ?
                  <IoPhonePortraitOutline fontSize={'20px'} /> : item?.device_info?.device_type == 'ماژیک' ?
                    <FaPenAlt fontSize={'20px'} /> : item?.device_info?.device_type == 'عینک' ?
                      <FaGlasses fontSize={'20px'} /> : ''}
            </HStack>
            <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text color={'black'} fontSize={'xs'}>زمان بارگذاری:</Text>
              <Text color={'black'} fontSize={'xs'}>{item?.created_at && convertToPersianNumber(moment(item?.created_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
              {type == 'archive' && <Text color={'black'}>|</Text>}
              {type == 'archive' && <Text color={'black'} fontSize={'xs'}>ثبت:</Text>}
              {type == 'archive' && <Text color={'black'} fontSize={'xs'}>{convertToPersianNumber(moment(item?.created_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>}
            </HStack>
            {type == 'archive' && <Badge color={'black'} fontSize={'xs'}>{status?.[item?.status]}</Badge>}
          </VStack>
          {type != 'tagged' ? <VStack w={'100%'}>
            <Grid templateColumns={'repeat(3 ,1fr)'} w={'100%'} gap={2}>
              <Button size={'sm'} leftIcon={<IoCheckmarkDoneSharp r={`${(item.viewed_at && !item.deleted_at) ? "#1cd440" : "blue.500"}`} />} onClick={() => handlePriority({ stream_id: item?.elastic_id, sql_id: item?.id, media_path: item?.media_path })}> پردازش سریع</Button>
              <Button size={'sm'} leftIcon={<IoCheckmark color={`${(item.viewed_at && !item.deleted_at) ? "#1cd440" : "blue.500"}`} />} onClick={() => handleConfirm(item?.id)} >تایید</Button>
              <Button size={'sm'} leftIcon={<AiOutlineDelete />} onClick={e => handleDelete(item?.id)}>حذف</Button>
              <Button size={'sm'} leftIcon={<IoDownloadOutline />} onClick={() => window.open(getConfig()?.CDN_BASE_URL + item?.media_path)}>دانلود</Button>
              <Button size={'sm'} leftIcon={<IoBandageOutline />} onClick={e => handleContention(item?.id, `${item.contention ? "false" : "true"}`)}>درگیری</Button>
              <Link to={`/show_loc/video_idsplit${item._id}`} target='_blank' >
                <Button size={'sm'} leftIcon={<IoMdLocate />} w={'100%'}>مکان</Button>
              </Link>
            </Grid>
          </VStack>
            :
            <Stack w={'100%'} alignItems={'center'} mt={'10px'}>
              <Button variant={'outline'} color={'blue.500'} borderColor={'blue.500'} _hover={{ backgroundColor: 'none' }} as={Link} to={`/frame/${item?.id}`}>نمایش فریم ها</Button>
            </Stack>}
        </VStack>
      </VStack>}
      {(type == 'mobile' || type == 'image') && <VStack w={'100%'} p={4}>
        <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
          <Text color={'black'}>نام عامل:</Text>
          <Text color={'black'}>{item?.full_name}</Text>
        </HStack>
        <VStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
          <Text textColor={'black'} fontSize={'xs'} >اطلاعات عامل:</Text>
          <Text textColor={'black'} fontSize={'xs'} pr={'10px'}>{item?.phone_number + ' | ' + item?.camera_id}</Text>
        </VStack>
      </VStack>}


      <Modal isOpen={isOpenMap} onClose={onCloseMap} >
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody zIndex={99999999}>

            {coordinate && <MapWithAccordion clickedPosition={coordinate} />}

          </ModalBody>
        </ModalContent>
      </Modal>

    </VStack>
  )
}

export default CameraCard
