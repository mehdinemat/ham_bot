import React, { useCallback, useEffect, useState } from 'react';
import MainLayout from '../../components/ui/main-layout';
import { Box, Button, Card, CardBody, CardFooter, CardHeader, Checkbox, Divider, Grid, GridItem, HStack, IconButton, Image, Input, InputGroup, InputRightElement, Modal, ModalBody, ModalCloseButton, ModalContent, ModalHeader, ModalOverlay, Stack, Tab, TabList, TabPanel, TabPanels, Tabs, Text, UnorderedList, useDisclosure, VStack } from '@chakra-ui/react';
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import LoadingDots from '../../components/utils/LoadingDots'
import Zoom from 'react-medium-image-zoom'
import Player from '../../components/players'
import useSWR from 'swr';
import moment from 'jalali-moment';
import convertToPersianNumber from '../../components/lib/convertPersianNumber';
import _, { map } from 'lodash';
import { IoPerson, IoSearch, IoTime } from 'react-icons/io5';
import ScoreCircles from '../../components/scoreCircle'
import FilterDrawer from '../../components/FilterDrawer';
import StreamList from '../../components/ui/strem-list';
import Headerpages from '../../components/Headerpages';
import { FaDisplay, FaRotate } from 'react-icons/fa6';
import Pagination from '../../components/Pagination';
import { IoIosArrowForward } from 'react-icons/io';
import { AiOutlineFilter } from 'react-icons/ai';
import { MdOutlineVideoCameraFront } from 'react-icons/md';
import { DebouncedInput } from '../../components/base/input';
import { getConfig } from '../../config';
import { motion, AnimatePresence } from 'framer-motion';


const MotionGridItem = motion(GridItem); // تبدیل به Motion component


const Main = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState('');
  const [firstFetching, setFirstFetching] = useState(false)
  const [isImageLoaded, setIsImageLoaded] = useState(false); // Track image loading state
  const [rotations, setRotations] = useState({});



  const { onOpen: onOpenFilter, isOpen: isOpenFilter, onClose: onCloseFilter } = useDisclosure()

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    camera_selected: withDefault(StringParam, '1'),
    page: withDefault(NumberParam, 1),
    menu: withDefault(BooleanParam, true),
    search: withDefault(StringParam, ''),
    number_camera: withDefault(NumberParam, 1),
    unique: withDefault(StringParam, 'true')

  });
  const { data: dataStream, isLoading: isLoadingStream } = useSWR(`/v2/stream/live?stream_id=${filters?.camera_selected}&unique=${filters?.unique || 'false'}`, null, { refreshInterval: 1000 })

  const { data: dataCameraStream, isLoading, mutate } = useSWR(`/v2/stream/?is_streaming=true&limit=3&page=${filters?.page}`, null, {
    onSuccess: (data) => {
      if (!filters?.camera_selected) {
        setFilters({ camera_selected: data?.data?.[0]?.id })
      }
    }, refreshInterval: false, revalidateIfStale: false, revalidateOnFocus: false
  },)
  const { data: dataCameraStream2, isLoading: isLoading2, mutate: mutate2 } = useSWR(`/v2/stream/?is_streaming=true&search_param=${filters?.search || ''}`)

  const { data: dataCamera, mutate: mutateStream } = useSWR(`/v2/stream/${localStorage.getItem("live_stream")}`)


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
    setFilters({ page: e })
  }

  useEffect(() => {
    if (dataCameraStream?.data && !firstFetching) {
      setFirstFetching(true)
      setFilters({ camera_selected: dataCameraStream?.data?.[0]?.id })
    }
  }, [dataCameraStream?.data])


  useEffect(() => {
    setFilters({ page: Math.ceil(filters?.number_camera / 3) || 1 })
  }, [filters?.camera_selected])

  useEffect(() => {
    if (filters?.search) {
      setFilters({ page: 1 })
    }
  }, [filters?.search])

  const handleRotate = (id) => {
    setRotations(prev => ({
      ...prev,
      [id]: !prev[id], // Toggle rotation per image ID
    }));
  };
  return (
    <MainLayout>
      <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'دوربین های درحال پردازش'} sidebar={<StreamList data={dataCameraStream2?.data} filters={filters} setFilters={setFilters} />} />

      <HStack backgroundColor={'#f1f5f9'} >
        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          {/* <Headerpages filterButton={onOpenFilter} title={'نمایش استریم ها'} /> */}

          <Grid templateColumns='repeat(9, 1fr)' w={'100%'}>
            <GridItem as={Card} variant={'outline'} colSpan={2} w={'100%'} padding={'10px'}>
              <HStack w={'100%'} alignItems={'center'} justifyContent={'start'} mb={'20px'} >
                <IconButton icon={<IoIosArrowForward />} fontSize={'20px'} onClick={e => setFilters({ menu: !filters?.menu })} />

                <Text fontWeight={'bold'}>تصاویر شناسایی شده</Text>
                {/* <LoadingDots /> */}
              </HStack>
              <Tabs onChange={e => setFilters({ unique: !e })} variant='soft-rounded' colorScheme='blue' w={'100%'} h={'calc( 100vh - 160px )'} >
                <TabList>
                  <Tab>منحصر به فرد</Tab>
                  <Tab>همه</Tab>
                </TabList>
                <VStack w={'100%'} h={'calc( 100vh - 160px )'} overflowY={'scroll'} overflowX={'hidden'}>
                  <Grid w={'100%'} justifyContent={'space-between'} h={'calc( 100vh - 160px )'} templateColumns='repeat(3, 1fr)' padding={'5px'}>
                    <AnimatePresence mode="popLayout">
                      {

                        dataStream?.map((item) => (
                          <MotionGridItem
                            key={item._id}
                            colSpan={3}
                            borderColor={'gray.200'}
                            my={2}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.5 }}
                          >
                            <Stack borderBottom={'1px'} borderColor={'gray.200'}>
                              <GridItem colSpan={3} my={2}>
                                <HStack mb={'10px'}>
                                  <Text fontWeight={'bold'} w={'100px'} textAlign={'start'}>شناسه:</Text>
                                  <Text fontWeight={'bold'}>{item?._source?.best_match?.identity_id}</Text>
                                </HStack>
                              </GridItem>
                              <GridItem colSpan={3} >
                                <HStack>
                                  <Image
                                    borderRadius={'5px'}
                                    cursor={'pointer'}
                                    src={getConfig()?.CDN_BASE_URL + item?._source?.face_url}
                                    width={'100px'} h={'100px'}
                                    onClick={() => handleImageClick(getConfig()?.CDN_BASE_URL + item?._source?.body_url)}
                                  // onLoad={handleImageLoad} 
                                  // opacity={isImageLoaded ? 1 : 0} 
                                  // transition="opacity 0.4s ease-in-out" 
                                  />
                                  <HStack alignItems={'start'} position={'relative'}>
                                    <Image
                                      borderRadius={'5px'}
                                      cursor={'pointer'}
                                      src={item?._source?.best_match?.url}
                                      w={'100px'} h={'100px'}
                                      transition="transform 0.5s ease"
                                      transform={rotations[item._id] ? 'rotate(180deg)' : 'rotate(0deg)'}
                                      onClick={() => handleImageClick(item?._source?.best_match?.url)}

                                    // onClick={() => handleImageClick('http://media.istockphoto.com/id/1335941248/photo/shot-of-a-handsome-young-man-standing-against-a-grey-background.jpg?s=1024x1024&w=is&k=20&c=82oh6AmEb8LFipL3cE0gZwu4t45sT5G3386m82MHz6k=')}
                                    // onLoad={handleImageLoad} 
                                    // opacity={isImageLoaded ? 1 : 0} 
                                    // transition="opacity 0.2s ease-in-out" 
                                    />
                                    <IconButton icon={<FaRotate />} position={'absolute'} variant={'ghost'} left={0}
                                      onClick={() => handleRotate(item._id)}
                                    />
                                  </HStack>
                                </HStack>

                              </GridItem>

                              <GridItem colSpan={3} as={VStack} w={'100%'} h={'100%'} alignItems={'start'} justifyContent={'start'} py={'5px'}>
                                <HStack mx={2} mt={'10px'} >
                                  <IoPerson />
                                  <Text fontSize={'sm'} fontWeight={'bold'} color={item?._source?.gender_class !== item?._source?.gender2_class && (item?._source?.body_conf > item?._source?.gender2_conf ? 'blue' : (item?._source?.gender_class !== item?._source?.gender2_class) && 'red')}>{item?._source?.gender_class}</Text>
                                  <Text fontSize={'sm'} color={item?._source?.gender_class !== item?._source?.gender2_class && (item?._source?.body_conf > item?._source?.gender2_conf ? 'blue' : (item?._source?.gender_class !== item?._source?.gender2_class) && 'red')}>({item?._source?.body_conf?.toFixed(3)})</Text>

                                  {item?._source?.hijab_class && <Divider orientation='vertical' />}

                                  <Text fontSize={'sm'} color={item?._source?.hijab_class !== item?._source?.hijab2_class && (item?._source?.body_conf > item?._source?.hijab2_conf ? 'blue' : (item?._source?.hijab_class !== item?._source?.hijab2_class) && 'red')}>{item?._source?.hijab_class}</Text>

                                  {item?._source?.hijab_class && <Text fontSize={'sm'} color={item?._source?.hijab_class !== item?._source?.hijab2_class && (item?._source?.body_conf > item?._source?.hijab2_conf ? 'blue' : (item?._source?.hijab_class !== item?._source?.hijab2_class) && 'red')}>({item?._source?.body_conf?.toFixed(3)})</Text>}
                                </HStack>
                                {item?._source?.gender2_class && <HStack mx={2} >
                                  <IoPerson />
                                  <Text fontSize={'sm'} fontWeight={'bold'} color={item?._source?.gender_class !== item?._source?.gender2_class && (item?._source?.body_conf < item?._source?.gender2_conf ? 'blue' : (item?._source?.gender_class !== item?._source?.gender2_class) && 'red')}>{item?._source?.gender2_class}</Text>
                                  {item?._source?.hijab2_class && <Text fontSize={'sm'} color={item?._source?.gender_class !== item?._source?.gender2_class && (item?._source?.body_conf < item?._source?.gender2_conf ? 'blue' : (item?._source?.gender_class !== item?._source?.gender2_class) && 'red')}>({item?._source?.gender2_conf?.toFixed(3)})</Text>}
                                  {item?._source?.hijab2_class && <Divider orientation='vertical' />}
                                  <Text fontSize={'sm'} color={item?._source?.hijab_class !== item?._source?.hijab2_class && (item?._source?.body_conf < item?._source?.hijab2_conf ? 'blue' : (item?._source?.hijab_class !== item?._source?.hijab2_class) && 'red')}>{item?._source?.hijab2_class}</Text>
                                  {item?._source?.hijab2_class != " " && <Text fontSize={'sm'} color={item?._source?.hijab_class !== item?._source?.hijab2_class && (item?._source?.body_conf < item?._source?.hijab2_conf ? 'blue' : (item?._source?.hijab_class !== item?._source?.hijab2_class) && 'red')}>({item?._source?.hijab2_conf?.toFixed(3)})</Text>}
                                </HStack>}
                                {/* <HStack mx={2} mt={'10px'}>
                            <IoPerson />
                            <Text fontSize={'sm'} fontWeight={'bold'}>{item?._source?.gender_class}</Text>
                            {item?._source?.hijab_class && <Divider orientation='vertical' />}
                            <Text fontSize={'sm'}>{item?._source?.hijab_class}</Text>
                          </HStack> */}
                                <VStack w={'100%'} alignItems={'start'}>
                                  <HStack>
                                    <Text fontWeight={'bold'} fontSize={'sm'} w={'100px'} textAlign={'start'}>شناسه:</Text>
                                    <Text fontSize={'sm'}>{item?._source?.best_match?.id}</Text>
                                  </HStack>
                                  <HStack>
                                    <Text fontWeight={'bold'} fontSize={'sm'} w={'60px'} textAlign={'start'}>شناسه ترک:</Text>
                                    <Text fontSize={'sm'}>{item?._source?.track_id}</Text>
                                  </HStack>

                                  <HStack alignItems={'start'} justifyContent={'start'}>
                                    <Text fontWeight={'bold'} fontSize={'sm'} w={'70px'} textAlign={'start'}>شناسه هویت:</Text>
                                    <Text fontSize={'sm'}>{
                                      _.replace(_.last(_.split(item?._source?.face_url, '/')), /\.jpg$/, '')

                                    }</Text>
                                  </HStack>
                                  <HStack alignItems={'start'} justifyContent={'start'} color={(item?._source?.temp_similar_to === item?._source?.temp_unique_id) && 'blue'}>
                                    <Text fontWeight={'bold'} fontSize={'sm'} w={'70px'} textAlign={'start'}>شناسه یکتا:</Text>
                                    <Text fontSize={'sm'}>{
                                      item?._source?.temp_unique_id

                                    }</Text>
                                  </HStack>
                                  <HStack alignItems={'start'} justifyContent={'start'} color={(item?._source?.temp_similar_to === item?._source?.temp_unique_id) && 'blue'}>
                                    <Text fontWeight={'bold'} fontSize={'sm'} w={'70px'} textAlign={'start'}>مشابه به:</Text>
                                    <Text fontSize={'sm'}>{
                                      item?._source?.temp_similar_to && item?._source?.temp_similar_to
                                    }</Text>
                                  </HStack>
                                  <HStack alignItems={'start'} justifyContent={'start'}>
                                    <Text fontWeight={'bold'} fontSize={'sm'} w={'70px'} textAlign={'start'}>درصد یکتایی:</Text>
                                    <Text fontSize={'sm'}>{
                                      item?._source?.temp_unique_cosine ? item?._source?.temp_unique_cosine?.toFixed(3) : 0
                                    }</Text>
                                  </HStack>
                                </VStack>
                                <HStack pl={'10px'} pr={'7px'} w={'100%'} justifyContent={'space-between'} >
                                  <HStack w={'100%'}>
                                    <IoTime color='gray' />
                                    <Text fontSize={'sm'}>{convertToPersianNumber(moment(item?._source?.created_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
                                  </HStack>
                                </HStack>
                                <VStack w={'100%'} alignItems={'start'}>
                                  <Text fontSize={'sm'} fontWeight={'bold'}>درصد اطمینان: {item?._source?.best_match?.conf}</Text>
                                  <ScoreCircles score={item?._source?.best_match?.conf * 100} />
                                </VStack>
                                {/* <WebSocketClient /> */}
                              </GridItem>
                            </Stack>
                          </MotionGridItem>

                        ))
                      }
                    </AnimatePresence>

                  </Grid>
                </VStack>
              </Tabs>

            </GridItem>
            <GridItem w={'100%'} colSpan={5}>
              <Box as={VStack} justifyContent={'start'} w={'95%'} height={'calc( 100vh - 100px )'} overflowY={'scroll'} >
                <VStack w={'100%'} alignItems={'center'} mt={'40px'}>
                  {/* <HStack w={'100%'} alignItems={'start'} justifyContent={'space-between'} mb={'40px'}>
                    <HStack>
                      <IconButton icon={<IoIosArrowForward />} fontSize={'20px'} onClick={e => setFilters({ menu: !filters?.menu })} />
                      <Text fontWeight={'bold'}>ویدئو آنلاین</Text>
                    </HStack>
                    <Button rightIcon={<AiOutlineFilter fontSize={'20px'} />} variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={onOpenFilter}>فیلتر و جستجو</Button>
                  </HStack> */}
                  {/* <Player src={`${dataCameraStream?.[0].hls_url}`} /> */}

                  <Box height={window.innerWidth > 1600 ? '500px' : '350px'}>


                    <Player width={window.innerWidth > 1600 ? '600px' : '400px'} src={`${getConfig()?.PROCESSED_HLS_BASE_URL}${dataCameraStream?.data?.find((it) => (
                      it?.id == filters?.camera_selected
                    ))?.id}.m3u8`} />
                  </Box>
                </VStack>
                <Grid templateColumns='repeat(3, 1fr)' gap={6} mt={'20px'} h={'200px'} w={'100%'} alignItems={'start'} justifyContent={'start'} >
                  {
                    dataCameraStream?.data?.map((item) => (
                      <VStack as={GridItem} h={'100%'} width={'100%'} alignItems={'start'} justifyContent={'space-between'}>
                        <Player src={`${getConfig()?.PROCESSED_HLS_BASE_URL}${item?.id}.m3u8`} width='200px' />
                        <VStack w={'100%'} h={'100%'} alignItems={'end'} justifyContent={'end'}>
                          <VStack w={'100%'} alignItems={'start'} gap={0}>
                            <Text fontWeight={'bold'}>{item?.name_1}</Text>
                            <Text fontWeight={'bold'}>{item?.name_2}</Text>
                            <HStack>
                              <Text>آدرس: </Text>
                              <Text>{item?.province} , {item?.city}</Text>
                            </HStack>
                          </VStack>
                          {/* <HStack w={'100%'} alignItems={'center'} justifyContent={'center'}> */}
                          {/* <Button colorScheme={item?.is_streaming ? 'blue' : 'gray'} onClick={e => handleAddStream(item, item?.is_streaming)} leftIcon={<FaDisplay />}>پردازش برخط</Button> */}
                          {/* </HStack> */}
                        </VStack>
                      </VStack>
                    ))
                  }
                </Grid>
              </Box>
              <HStack w={'100%'} alignItems={'center'} justifyContent={'center'}>
                <Pagination currentPage={filters?.page}
                  totalPages={Math.ceil(dataCameraStream?.total / 3)}
                  onPageChange={handlePageChange}
                  limitPage={6}
                />
              </HStack>
            </GridItem>
            <GridItem as={Card} variant={'outline'} overflowY={'scroll'} colSpan={2} w={'100%'} padding={'10px'}>
              <VStack w={'100%'} gap={'20px'}>
                <InputGroup >
                  <Input placeholder='جست و جو...' as={DebouncedInput} color={'black'} onChange={e => setFilters({ search: e })} />
                  <InputRightElement>
                    <IoSearch /></InputRightElement>
                </InputGroup>
                <UnorderedList display={'flex'} alignItems={'start'} w={'100%'} flexDirection={'column'} styleType="''" margin={0} gap={2}>
                  {
                    dataCameraStream2?.data?.map((item, index) => (
                      <HStack borderBottom={'1px'} borderColor={'gray.200'} py={'10px'} w={'100%'} cursor={'pointer'} onClick={e => setFilters({ camera_selected: item?.id, number_camera: index + 1 })}>
                        <Checkbox isChecked={filters?.camera_selected == item?.id} onChange={e => {
                          if (e.target.checked) {
                            // setFilters({ camera_selected: item?.id })
                          } else {
                            // setFilters({ camera_selected: undefined })
                          }
                        }}></Checkbox>
                        <VStack w={'100%'} alignItems={'start'}>
                          <Text color={'black'} textAlign={'start'}>{item?.name_1}</Text>
                          <HStack>
                            <Text >{item?.name_2}</Text>
                            <MdOutlineVideoCameraFront color='black' />
                          </HStack>
                        </VStack>
                      </HStack>
                    ))
                  }
                </UnorderedList>
              </VStack>
            </GridItem>
          </Grid>
        </VStack>
      </HStack>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        isCentered
      >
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
}

export default Main;
