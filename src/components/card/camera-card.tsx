import React from 'react'
import { Card, CardHeader, CardBody, CardFooter, Image, Stack, Heading, Text, Divider, ButtonGroup, Button, VStack, HStack, IconButton, useToast } from '@chakra-ui/react'
import convertToPersianNumber from '../lib/convertPersianNumber'
import { IoCheckmark, IoDownloadOutline, IoBandageOutline, IoCheckmarkDoneSharp } from "react-icons/io5";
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
  axios.patch(baseUrl + url + (id ? `?videos_id=${id}` : ''), null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })

const postRequest = (url, { arg: { id, ...data } }) => {
  axios.post(baseUrl + url + (id ? `?video_id=${id}` : ''), null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const CameraCard = ({ type, item, dataUser, src, id }) => {
  const toast = useToast()
  const { trigger: confirmArchive, isMutating: isConfirmArchive, isLoading: isConfirmDelete } = useMutation(`/v1/camera_manager/confirm_video`, createConfirm, {
    onSuccess: () => {

    }
  })

  const { trigger: triggerPriority, isMutating: isMutatingPriority, isLoading: isLoadingPriority } = useMutation(`/v1/camera_manager/force_video_analyze`, postRequest, {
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

  const handleConfirm = (id) => {
    confirmArchive({ id })
  }

  const handlePriority = (e) => {
    triggerPriority({ id: e })
  }

  return (
    <Card >
      <CardBody p={0} as={VStack} backgroundColor={'#404099'} h={'50px'}>
        {type == 'entezami' && <Player1 auth={{ user: 'demo', pass: 'demo' }} src={src} />}

        {type == 'archive' && <ReactPlayer width={'100%'} onClickPreview stopOnUnmount controls url={cdn + item?._source?.media_path} />}

        {type == 'mobile' && <Player src={`https://srhls.aiengines.ir/hls/${item}.m3u8`} />}

        {type == 'external' && <img width={'300'} height={'230'} id={id} />
        }
        {
          type == 'tagged' && <video src={cdn + item?.proc_path} controls />
        }

        {
          (type == 'archive' || type == 'tagged') && <VStack w={'100%'} p={4}>
            <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text color={'white'}>نام عامل:</Text>
              <Text color={'white'}>{type == 'archive' ? dataUser?.data?.[item?._source?.cam_id]?.name : dataUser?.data?.[item?.cam_id]?.name}</Text>
            </HStack>
            <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text textColor={'gray.100'} fontSize={'xs'} >اطلاعات عامل:</Text>
              <Text textColor={'gray.100'} fontSize={'xs'}>{type == 'archive' ? dataUser?.data?.[item?._source?.cam_id]?.phone_number + ' | ' + item?._source?.cam_id : (dataUser?.data?.[item?.cam_id]?.phone_number + ` (${dataUser?.data?.[item?.cam_id]?.type})`)}</Text>
            </HStack>
            <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text color={'white'} fontSize={'xs'}>زمان بارگذاری:</Text>
              <Text color={'white'} fontSize={'xs'}>{convertToPersianNumber(moment(item?._source?.start_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
              {type == 'archive' && <Text color={'white'}>|</Text>}
              {type == 'archive' && <Text color={'white'} fontSize={'xs'}>ثبت:</Text>}
              {type == 'archive' && <Text color={'white'} fontSize={'xs'}>{convertToPersianNumber(moment(item?._source?.end_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>}
            </HStack>
            {type != 'tagged' ? <HStack>
              <IconButton icon={<IoCheckmarkDoneSharp />} color={`${(item._source.viewed_at && !item._source.deleted_at) ? "#1cd440" : "white"}`} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'25px'} onClick={() => handlePriority(item?._id)} />
              <IconButton icon={<IoCheckmark />} color={`${(item._source.viewed_at && !item._source.deleted_at) ? "#1cd440" : "white"}`} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'25px'} onClick={() => handleConfirm(item?._id)} />
              <IconButton icon={<AiOutlineDelete />} color={'white'} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'25px'} />
              <span onClick={() => window.open(cdn + item?._source?.media_path)}>
                <IconButton icon={<IoDownloadOutline />} color={'white'} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'25px'} />
              </span>
              <IconButton icon={<IoBandageOutline />} color={'white'} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'25px'} />
              <Link to={`/show_loc/video_idsplit${item._id}`} target='_blank'><IconButton icon={<IoMdLocate />} color={'white'} variant={'ghost'} _hover={{ backgroundColor: 'none' }} fontSize={'25px'} /></Link>

            </HStack>
              :
              <Stack w={'100%'} alignItems={'end'}>
                <Button variant={'outline'} color={'white'} _hover={{ backgroundColor: 'none' }} as={Link} to={`/frame/${item?.id}`}>نمایش فریم ها</Button>
              </Stack>}
          </VStack>

        }
        {
          type == 'mobile' && <VStack w={'100%'} p={4}>
            <HStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text color={'white'}>نام عامل:</Text>
              <Text color={'white'}>{dataUser?.data?.[item]?.name} {`(${dataUser?.data?.[item]?.type})`}</Text>
            </HStack>
            <VStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text textColor={'gray.100'} fontSize={'xs'} >اطلاعات عامل:</Text>
              <Text textColor={'gray.100'} fontSize={'xs'} pr={'10px'}>{dataUser?.data?.[item]?.phone_number + ' | ' + item}</Text>
            </VStack>
          </VStack>
        }
      </CardBody>
    </Card>
  )
}

export default CameraCard
