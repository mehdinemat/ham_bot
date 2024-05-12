import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button, useDisclosure, Modal, ModalOverlay, ModalBody, ModalContent, Skeleton, Grid, GridItem } from '@chakra-ui/react'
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
import Headerpages from '../../components/Headerpages';
import FilterDrawer from '../../components/FilterDrawer';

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
  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()
  const { isOpen: isOpenModal, onClose: onCloseModal, onOpen: onOpenModal } = useDisclosure()

  const { data: dataMobile, isLoading, error } = useSWR(`/v1/camera_manager/camera_id_lst?${new URLSearchParams(params || '')}`, { refreshInterval: 5000 })
  const { data: dataUser, isLoading: isLoadingUser, error: errorUser } = useSWR(`/v1/camera_manager/get_camera_id_to_name?all=true`, { refreshInterval: 5000 })
  const { data: dataEntezami, isLoading: isLoadingEntezami } = useSWR(`/v1/camera_manager/online_police_camera_id`, { refreshInterval: 5000 })

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, '') || '',
    phone_number: withDefault(StringParam, '') || '',
    id: withDefault(StringParam, '') || '',
    national_number: withDefault(StringParam, '') || '',
    city: withDefault(StringParam, '') || '',
    date: withDefault(StringParam, '') || '',
    option: withDefault(BooleanParam, 1),
    stream: withDefault(NumberParam, 0),
    stream_id: withDefault(StringParam, ''),
    menu: withDefault(BooleanParam, true)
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

      <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'}>
        {/* <SubLayout /> */}
        <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout />} />

        <VStack marginRight={filters?.menu ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} />
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'#0F172A'} w={'100%'} textAlign={'start'} fontSize={'22px'}>دوربین های آنلاین انتظامی</Text>
            <HStack w={'100%'}>
              <Text color={'white'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'} color={'#0F172A'}>
                <Link to={`/entezami`} >
                  مشاهده بیشتر
                </Link>
              </Text>
              <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'#0F172A'} fontSize={'20px'} _hover={{ backgroundColor: 'none' }} />
            </HStack>
          </HStack>
          {isLoadingEntezami
            ? <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'} h={'400px'} paddingY={'20px'} px={'20px'}>
              {
                Array(6).fill().map((item) => (
                  <GridItem>
                    <Skeleton
                      height='150px'
                      w={'100%'}
                      borderRadius={'50px'}
                    />
                  </GridItem>
                ))
              }
            </SimpleGrid>
            : <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'}  >
              {
                dataEntezami?.map((item) => (
                  <CameraCard type={'entezami'} item={item} />
                ))
              }
            </SimpleGrid>}
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'#0F172A'} w={'100%'} textAlign={'start'} fontSize={'22px'} mt={'20px'}>دوربین های آنلاین موبایل</Text>
            <HStack w={'100%'}>
              <Text color={'#0F172A'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'}>
                <Link to={`/mobile`} >
                  مشاهده بیشتر
                </Link>
              </Text>
              <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'#0F172A'} fontSize={'20px'} _hover={{ backgroundColor: 'none' }} />
            </HStack>
          </HStack>
          <SimpleGrid columns={[2, 2, 3]} spacing={4} w={'100%'}  >
            {
              dataMobile?.map((item) => (
                (dataUser?.data[item].type == 'phone') && <CameraCard type={'mobile'} item={item} dataUser={dataUser} />))

            }
          </SimpleGrid>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'#0F172A'} w={'100%'} textAlign={'start'} fontSize={'22px'} mt={'20px'}>دوربین های آنلاین خارجی</Text>
            <HStack w={'100%'}>
              <Text color={'#0F172A'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'}>
                <Link to={`/outside`} >
                  مشاهده بیشتر
                </Link>
              </Text>
              <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'#0F172A'} fontSize={'20px'} />
            </HStack>
          </HStack>
          <SimpleGrid columns={[2, 2, 3]} spacing={4} w={'100%'}  >
            {
              dataMobile?.map((item) => (
                dataUser?.data[item].type == 'camera' && <CameraCard type={'mobile'} item={item} dataUser={dataUser} />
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
