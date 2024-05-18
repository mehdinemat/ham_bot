import React, { useEffect, useState } from 'react'
import { Card, CardHeader, CardBody, CardFooter, Image, Stack, Heading, Text, Divider, ButtonGroup, Button, VStack, HStack, IconButton, useToast, Box, Tooltip, Grid } from '@chakra-ui/react'
import convertToPersianNumber from '../lib/convertPersianNumber'
import { IoCheckmark, IoDownloadOutline, IoBandageOutline, IoCheckmarkDoneSharp, IoPlayOutline } from "react-icons/io5";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdLocate } from "react-icons/io";
import { Link } from 'react-router-dom';
import Player from '../players'
import moment from 'jalali-moment';
import { baseUrl } from '../lib/api';
import axios from 'axios';
import useMutation from 'swr/mutation'
import ReactPlayer from 'react-player';
import Player1 from '../player1';
import useSWR from 'swr';

const cdn = 'https://cdn.d.aiengines.ir/'

const createConfirm = (url, { arg: { id, ...data } = {} } = {}) =>
  axios.patch(url + (id ? `?videos_id=${id}` : ''), null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })

const postRequest = (url, { arg: { id, ...data } }) => {
  axios.post(url + (id ? `?video_id=${id}` : ''), null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const deleteRequest = (url, { arg: { video_id } }) => {
  return axios.patch(url, { video_id }, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const CameraCard = ({ type, item, dataUser, src, id, setFilters, onOpen }) => {
  const toast = useToast()
  const [key, setKey] = useState(0); // key used to force re-render

  const { trigger: triggerDelete, isMutating: isMutatingDelete, isLoading: isLoadingDelete } = useMutation(`http://192.168.10.37:8000/camera_backend/v2/stream/delete_video`, deleteRequest, {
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

  const { trigger: confirmArchive, isMutating: isConfirmArchive, isLoading: isConfirmDelete } = useMutation(`http://192.168.10.37:8000/camera_backend/v2/stream/confirm_video`, createConfirm, {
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

  const { trigger: triggerPriority, isMutating: isMutatingPriority, isLoading: isLoadingPriority } = useMutation(`http://192.168.10.37:8000/camera_backend/v2/analyze/force_video_analyze`, postRequest, {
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

  const handlePriority = (e) => {
    triggerPriority({ id: e })
  }
  const handleDelete = e => {
    // console.log(e, 'this is e')
    triggerDelete({ video_id: e })
  }

  return (
    <Card maxW='lg' backgroundColor="white">
      <CardBody as={VStack} h={'50px'} p={2} height={'100%'} justifyContent={'space-between'}>
        {type == 'entezami' && < Player src={`https://srhls.aiengines.ir/hls/${item}.m3u8`} />}

        {type == 'archive' && <ReactPlayer width={'100%'} height={'300px'} stopOnUnmount controls url={cdn + item?._source?.media_path} />}
        {type == 'mobile' && < Player src={`https://srhls.aiengines.ir/hls/${item}.m3u8`} />}

        {type == 'external' && <img width={'300'} height={'230'} id={id} />
        }
        {
          type == 'tagged' && <Box as='video' src={cdn + item?.proc_path} controls maxH={'300px'} width={'100%'} />
        }
        {
          type == 'image' && <Box position={'relative'}>
            <Image src={`https://cdn.d.aiengines.ir/bina/camera-thumbs/${item}.jpg?${key}`} width={'100%'} height={'350px'} id={item} />
            <IconButton icon={<IoPlayOutline />} position={'absolute'} top={'50%'} left={0} right={0} bottom={0} variant={'ghost'} color={'white'} fontSize={'50px'} onClick={e => {
              setFilters({ stream_id: item })
              onOpen()
            }} _hover={{ backgroundColor: 'none' }} _active={{ backgroundColor: 'none' }} />
          </Box>
        }

        {
          (type == 'archive' || type == 'tagged') && <VStack w={'100%'} px={4} h={'auto'} justifyContent={'space-between'}>
            {/* <Text color={'white'}>{item?._source?.owner || item?.owner}</Text> */}
            <VStack w={'100%'}>
              <VStack w={'100%'}>
                <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
                  <Text color={'black'}>نام عامل:</Text>
                  <Text color={'black'}>{type == 'archive' ? dataUser?.data?.[item?._source?.cam_id]?.name || item?._source?.owner || item?.owner : dataUser?.data?.[item?.cam_id]?.name || ''}</Text>
                </HStack>
                <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
                  <Text textColor={'black'} fontSize={'xs'} >اطلاعات عامل:</Text>
                  <Text textColor={'black'} fontSize={'xs'}>{type == 'archive' ? (dataUser?.data?.[item?._source?.cam_id]?.phone_number || '' + ' | ' + item?._source?.cam_id || '') : (dataUser?.data?.[item?.cam_id]?.phone_number || '' + ` (${dataUser?.data?.[item?.cam_id]?.type || ''})`)}</Text>
                </HStack>
                <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
                  <Text color={'black'} fontSize={'xs'}>زمان بارگذاری:</Text>
                  <Text color={'black'} fontSize={'xs'}>{convertToPersianNumber(moment(item?._source?.start_video_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
                  {type == 'archive' && <Text color={'black'}>|</Text>}
                  {type == 'archive' && <Text color={'black'} fontSize={'xs'}>ثبت:</Text>}
                  {type == 'archive' && <Text color={'black'} fontSize={'xs'}>{convertToPersianNumber(moment(item?._source?.end_video_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>}
                </HStack>
              </VStack>
              {type != 'tagged' ? <VStack w={'100%'}>
                <Grid templateColumns={'repeat(3 ,1fr)'} w={'100%'} gap={2}>
                  <Button fontSize={'sm'} leftIcon={<IoCheckmarkDoneSharp r={`${(item._source.viewed_at && !item._source.deleted_at) ? "#1cd440" : "blue.500"}`} />} onClick={() => handlePriority(item?._id)}> پردازش سریع</Button>{console.log(item?._source)}
                  <Button fontSize={'sm'} leftIcon={<IoCheckmark color={`${(item._source.viewed_at && !item._source.deleted_at) ? "#1cd440" : "blue.500"}`} />} onClick={() => handleConfirm(item?._id)} >تایید</Button>
                  <Button fontSize={'sm'} leftIcon={<AiOutlineDelete />}>حذف</Button>
                  <Button fontSize={'sm'} leftIcon={<IoDownloadOutline />} onClick={() => window.open(cdn + item?._source?.media_path)}>دانلود</Button>
                  <Button fontSize={'sm'} leftIcon={<IoBandageOutline />}>درگیری</Button>
                  <Link to={`/show_loc/video_idsplit${item._id}`} target='_blank' >
                    <Button fontSize={'sm'} leftIcon={<IoMdLocate />} w={'100%'}>مکان</Button>
                  </Link>
                </Grid>

                {/* <Tooltip label={'پردازش سریع'}><IconButton icon={<IoCheckmarkDoneSharp />} color={`${(item._source.viewed_at && !item._source.deleted_at) ? "#1cd440" : "blue.500"}`} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'xl'} onClick={() => handlePriority(item?._id)} /></Tooltip>
                <Tooltip label={'تایید'}><IconButton icon={<IoCheckmark />} color={`${(item._source.viewed_at && !item._source.deleted_at) ? "#1cd440" : "blue.500"}`} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'xl'} onClick={() => handleConfirm(item?._id)} /></Tooltip>
                <Tooltip label={'حذف'}><IconButton icon={<AiOutlineDelete />} color={'blue.500'} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'xl'} /></Tooltip>
                <IconButton icon={<IoDownloadOutline />} color={'blue.500'} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'xl'} onClick={() => window.open(cdn + item?._source?.media_path)} />
                <Tooltip label={'درگیری'}><IconButton icon={<IoBandageOutline />} color={'blue.500'} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'xl'} /></Tooltip>
                <Link to={`/show_loc/video_idsplit${item._id}`} target='_blank'>
                  <Tooltip label={'مکان'}><IconButton icon={<IoMdLocate />} color={'blue.500'} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'xl'} /></Tooltip>
                </Link> */}

              </VStack>

                :
                <Stack w={'100%'} alignItems={'center'} mt={'10px'}>
                  <Button variant={'outline'} color={'blue.500'} borderColor={'blue.500'} _hover={{ backgroundColor: 'none' }} as={Link} to={`/frame/${item?.id}`}>نمایش فریم ها</Button>
                </Stack>}
            </VStack>
            {type != 'tagged' ? <VStack w={'100%'}>
              <Grid templateColumns={'repeat(3 ,1fr)'} w={'100%'} gap={2}>
                <Button size={'sm'} leftIcon={<IoCheckmarkDoneSharp r={`${(item.viewed_at && !item.deleted_at) ? "#1cd440" : "blue.500"}`} />} onClick={() => handlePriority(item?.id)}> پردازش سریع</Button>
                <Button size={'sm'} leftIcon={<IoCheckmark color={`${(item.viewed_at && !item.deleted_at) ? "#1cd440" : "blue.500"}`} />} onClick={() => handleConfirm(item?.id)} >تایید</Button>
                <Button size={'sm'} leftIcon={<AiOutlineDelete />} onClick={e => handleDelete(item?.id)}>حذف</Button>
                <Button size={'sm'} leftIcon={<IoDownloadOutline />} onClick={() => window.open(cdn + item?.media_path)}>دانلود</Button>
                <Button size={'sm'} leftIcon={<IoBandageOutline />}>درگیری</Button>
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
      </CardBody>
    </Card>
  )
}

export default CameraCard
