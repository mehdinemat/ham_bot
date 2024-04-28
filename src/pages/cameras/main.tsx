import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button } from '@chakra-ui/react'
import CameraCard from '../../components/card/camera-card'
import { IoIosArrowBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import SubLayout from '../../components/ui/sub-layout';
import { StringParam, useQueryParams, withDefault } from 'use-query-params';
import React, { useState, useRef, useEffect } from 'react'
import useWebSocket, { ReadyState } from "react-use-websocket"

import useSWR from 'swr';
import MainLayout from '../../components/ui/main-layout';

const cams = [
  'cam-khz-1',
  'cam-khz-2',
  'cam-khz-3',
  'cam-khz-4',
  'cam-mz-bridge',
  'cam-mz-bs',
  // 'cam-khz-4'
]

const Main = () => {

  const [params, setParams] = useState(null)

  const { data: dataMobile, isLoading, error } = useSWR(`/v1/camera_manager/camera_id_lst?${new URLSearchParams(params || '')}`, { refreshInterval: 5000 })
  const { data: dataUser, isLoading: isLoadingUser, error: errorUser } = useSWR(`/v1/camera_manager/get_camera_id_to_name?all=true`, { refreshInterval: 5000 })

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, '') || '',
    phone_number: withDefault(StringParam, '') || '',
    id: withDefault(StringParam, '') || '',
    national_number: withDefault(StringParam, '') || '',
    city: withDefault(StringParam, '') || '',
    date: withDefault(StringParam, '') || ''
  })

  useEffect(() => {
    setParams({
      name: filters?.name,
      phone_number: filters?.phone_number,
      id: filters?.id,
      national_number: filters?.national_number,
      city: filters?.city,
      date: filters?.date
    })
  }, [filters])


  const imgRef = useRef()
  const imgRef1 = useRef()
  const canvasRef = useRef()

  const [play, setPlay] = useState(false)
  const [play1, setPlay1] = useState(false)
  const [cameras, setCameras] = useState({})

  const handleTogglePlay = (camId) => {
    console.log(cameras, 'this is cam')
    setCameras({ ...cameras, [camId]: { play: !cameras[camId].play } }
    )
  }

  return (
    <MainLayout>
      <HStack>
        <SubLayout />
        <VStack marginRight={'500px'} paddingY={'30px'} px={'20px'} overflowY={'scroll'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} h={'100vh'} w={'100%'} gap={'20px'}>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'white'} w={'100%'} textAlign={'start'} fontSize={'22px'}>دوربین های آنلاین انتظامی</Text>
            <HStack w={'100%'}>
              <Text color={'white'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'}>
                <Link to={`/entezami`} >
                  مشاهده بیشتر
                </Link>
              </Text>
              <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'white'} fontSize={'20px'} _hover={{ backgroundColor: 'none' }} />
            </HStack>
          </HStack>
          <SimpleGrid columns={[2, 2, 3]} spacing={8} w={'100%'}  >
            {
              cams?.map((item) => (
                <CameraCard type={'entezami'} src={`https://sat.aiengines.ir/hls/${item}.m3u8`} />
              ))
            }
          </SimpleGrid>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'white'} w={'100%'} textAlign={'start'} fontSize={'22px'} mt={'20px'}>دوربین های آنلاین موبایل</Text>
            <HStack w={'100%'}>
              <Text color={'white'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'}>
                <Link to={`/mobile`} >
                  مشاهده بیشتر
                </Link>
              </Text>
              <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'white'} fontSize={'20px'} _hover={{ backgroundColor: 'none' }} />
            </HStack>
          </HStack>
          <SimpleGrid columns={[2, 2, 3]} spacing={8} w={'100%'}  >
            {
              dataMobile?.map((item) => (
                dataUser?.data[item].type != 'camera' && <CameraCard type={'mobile'} item={item} dataUser={dataUser} />
              ))
            }
          </SimpleGrid>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'white'} w={'100%'} textAlign={'start'} fontSize={'22px'} mt={'20px'}>دوربین های آنلاین خارجی</Text>
            <HStack w={'100%'}>
              <Text color={'white'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'}>
                <Link to={`/outside`} >
                  مشاهده بیشتر
                </Link>
              </Text>
              <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'white'} fontSize={'20px'} />
            </HStack>
          </HStack>
          <SimpleGrid columns={[2, 2, 3]} spacing={8} w={'100%'}  >
            {
              dataMobile?.map((item) => (
                dataUser?.data[item].type != 'phone' && <CameraCard type={'mobile'} item={item} dataUser={dataUser} />
              ))
            }
          </SimpleGrid>
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Main
