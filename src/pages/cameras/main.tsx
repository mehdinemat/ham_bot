import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button, useDisclosure, Modal, ModalOverlay, ModalBody, ModalContent } from '@chakra-ui/react'
import CameraCard from '../../components/card/camera-card'
import { IoIosArrowBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import SubLayout from '../../components/ui/sub-layout';
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import React, { useState, useRef, useEffect } from 'react'
import useWebSocket, { ReadyState } from "react-use-websocket"

import useSWR from 'swr';
import MainLayout from '../../components/ui/main-layout';
import DrawerSetting from '../../components/DrawerSetting';
import Player1 from '../../components/players';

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
  const { isOpen, onClose, onOpen } = useDisclosure()
  const { isOpen: isOpenModal, onClose: onCloseModal, onOpen: onOpenModal } = useDisclosure()

  const { data: dataMobile, isLoading, error } = useSWR(`/v1/camera_manager/camera_id_lst?${new URLSearchParams(params || '')}`, { refreshInterval: 5000 })
  const { data: dataUser, isLoading: isLoadingUser, error: errorUser } = useSWR(`/v1/camera_manager/get_camera_id_to_name?all=true`, { refreshInterval: 5000 })
  const { data: dataEntezami } = useSWR(`/v1/camera_manager/online_police_camera_id`, { refreshInterval: 5000 })

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, '') || '',
    phone_number: withDefault(StringParam, '') || '',
    id: withDefault(StringParam, '') || '',
    national_number: withDefault(StringParam, '') || '',
    city: withDefault(StringParam, '') || '',
    date: withDefault(StringParam, '') || '',
    option: withDefault(BooleanParam, 1),
    stream: withDefault(NumberParam, 0),
    stream_id: withDefault(StringParam, '')
  })

  useEffect(() => {
    setParams({
      name: filters?.name,
      phone_number: filters?.phone_number,
      id: filters?.id,
      national_number: filters?.national_number,
      city: filters?.city,
      date: filters?.date,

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

  useEffect(() => {
    if (!isOpenModal) {
      setFilters({ stream_id: '' })
    }
  }, [isOpenModal])

  return (
    <MainLayout>
      <HStack backgroundColor={'#00001C'}>
        <SubLayout />
        <VStack marginRight={filters?.option ? '470px' : '250px'} transition={'.5s'} paddingY={'10px'} px={'20px'} overflowY={'scroll'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} h={'100vh'} w={'100%'} gap={'20px'}>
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
              dataEntezami?.map((item) => (
                <CameraCard type={'entezami'} item={item} />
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
                (dataUser?.data[item].type != 'camera') && filters?.stream ? <CameraCard type={'image'} item={item} dataUser={dataUser} setFilters={setFilters} onOpen={onOpenModal} /> : <CameraCard type={'mobile'} item={item} dataUser={dataUser} />))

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
      <DrawerSetting onOpen={onOpen} onClose={onClose} isOpen={isOpen} setFilters={setFilters} filters={filters} />

      <Modal isOpen={isOpenModal} onClose={onCloseModal}>
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>
            <Player1 src={`https://srhls.aiengines.ir/hls/${filters?.stream_id}.m3u8`} />
          </ModalBody>

        </ModalContent>
      </Modal>
    </MainLayout>
  )
}

export default Main
