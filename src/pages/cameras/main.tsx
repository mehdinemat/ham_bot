import { Box, Container, Text, SimpleGrid, Stack, VStack, HStack, IconButton, Button, useDisclosure, Modal, ModalOverlay, ModalBody, ModalContent, Skeleton, Grid, GridItem, Card, Tabs, TabList, Tab, TabPanels, TabPanel } from '@chakra-ui/react'
import CameraCard from '../../components/card/camera-card'
import { IoIosArrowBack } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import SubLayout from '../../components/ui/sub-layout';
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import React, { useState, useRef, useEffect } from 'react'
import useSWR from 'swr';
import MainLayout from '../../components/ui/main-layout';
import DrawerSetting from '../../components/DrawerSetting';
import Player1 from '../../components/players';
import Headerpages from '../../components/Headerpages';
import FilterDrawer from '../../components/FilterDrawer';
import { IoRefresh } from 'react-icons/io5';
import Pagination from '../../components/Pagination'

const entezami = [
  'cam-mz-bridge',
  'cam-mz-bs',
  'cam-khz-9',
  'cam-khz-8',
  'cam-khz-7',
  'cam-khz-6',
  'cam-khz-5',
  'cam-khz-4',
  'cam-khz-3',
  'cam-khz-2',
  'cam-khz-1',
  'cam-khs-1',
  'cam-kish-1',
  'cam-kish-2',
  'cam-kish-3',
  'cam-kish-4',
  'cam-kish-5',
  'cam-kish-6',
]

const Main = () => {

  const [params, setParams] = useState(null)
  const { isOpen, onClose, onOpen } = useDisclosure()
  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()
  const { isOpen: isOpenModal, onClose: onCloseModal, onOpen: onOpenModal } = useDisclosure()

  const { data: dataCamera, isLoading: isLoadingCamera, error: errorCamera } = useSWR(`/v2/stream/camera_manager?kind=online`, null, { refreshInterval: 3000 })

  const { data: dataCameraStream, isLoading, mutate } = useSWR('/v2/stream/?status=true')
  const { data: dataUpdate, isLoading: isLoadingUpdate, mutate: mutateUpdate } = useSWR('/v2/stream/update_hls', null, {
    refreshInterval: false, refreshWhenHidden: false, revalidateOnMount: false, revalidateOnFocus: false, revalidateIfStale: false
  })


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
    menu: withDefault(BooleanParam, true),
    entezami_page: withDefault(NumberParam, 1)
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

  const [cameras, setCameras] = useState({})

  useEffect(() => {
    if (!isOpenModal) {
      setFilters({ stream_id: '' })
    }
  }, [isOpenModal])

  useEffect(() => {
    console.log(dataCamera)
  }, [dataCamera])

  const handleAddLiveStream = () => {
    console.log('slama man hastam')
  }

  const handleCLickRefresh = () => {
    mutateUpdate()
  }

  const handleEntezamiPageChange = (e) => {
    setFilters({ entezami_page: e })
  }

  return (
    <MainLayout>

      <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'}>
        <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout />} />

        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <Headerpages filterButton={onOpenFilter} title={'فیلم آنلاین'} />
          <HStack w={'100%'} justifyContent={'space-between'}>


            <Tabs w={'100%'} variant='soft-rounded' colorScheme='blue'>
              <TabList>
                <Tab>دوربین های آنلاین انتظامی</Tab>
                <Tab>دوربین های آنلاین موبایل</Tab>
                <Tab>دوربین های آنلاین خارجی</Tab>
              </TabList>

              <TabPanels>
                <TabPanel>
                  <HStack mb={'20px'}>
                    {/* <Text color={'#0F172A'} w={'200px'} textAlign={'start'} fontSize={'22px'}>دوربین های آنلاین</Text> */}
                    <IconButton icon={<IoRefresh />} colorScheme='blue' onClick={e => handleCLickRefresh()} />

                    <HStack w={'100%'}>
                      <Text color={'black'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'} >
                        <Link to={`/entezami`} >
                          مشاهده بیشتر
                        </Link>
                      </Text>
                      <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'#0F172A'} fontSize={'20px'} _hover={{ backgroundColor: 'none' }} />
                    </HStack>

                  </HStack>

                  {isLoadingCamera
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
                    : <SimpleGrid columns={[1, 1, 2, 4]} spacing={4} w={'100%'}  >
                      {
                        dataCameraStream?.data?.map((item, index) => (
                          <CameraCard type={'entezami'} item={item} mutate={mutate} />
                          // <CameraCard type={'entezami'} item={dataCamera?.police?.[index]?.camera_id} />
                        ))
                      }
                    </SimpleGrid>}

                  <HStack w={'100%'} alignItems={'center'} justifyContent={'center'} mt={'20px'}>
                    <Pagination currentPage={filters?.entezami_page}
                      totalPages={Math.ceil(dataCameraStream?.total) / 10}
                      onPageChange={handleEntezamiPageChange}
                    />
                  </HStack>

                </TabPanel>
                <TabPanel>

                  <HStack w={'100%'} justifyContent={'space-between'}>
                    <HStack w={'100%'}>
                      <Text color={'#0F172A'} w={'100%'} textAlign={'end'} fontSize={'15px'} cursor={'pointer'}>
                        <Link to={`/mobile`} >
                          مشاهده بیشتر
                        </Link>
                      </Text>
                      <IconButton icon={<IoIosArrowBack />} variant={'ghost'} color={'#0F172A'} fontSize={'20px'} _hover={{ backgroundColor: 'none' }} />
                    </HStack>
                  </HStack>
                  <SimpleGrid columns={[2, 2, 4]} spacing={4} w={'100%'}  >
                    {
                      dataCamera?.phone?.map((item) => (
                        <CameraCard type={'mobile'} item={item} />))
                    }
                  </SimpleGrid>
                </TabPanel>
                <TabPanel>

                  <HStack w={'100%'} justifyContent={'space-between'}>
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
                      dataCamera?.camera?.map((item) => (
                        <CameraCard type={'mobile'} item={item} />
                      ))
                    }
                  </SimpleGrid>
                </TabPanel>
              </TabPanels>
            </Tabs>

          </HStack>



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
