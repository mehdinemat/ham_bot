import {
  Box, Button, ButtonGroup, Card, CardBody, CardFooter, CardHeader, Divider, HStack, Heading, Image, Link, Stack, Tab, TabList, TabPanel, TabPanels, Tabs, Text, VStack, Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure, Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
  Grid,
  IconButton,
} from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import SliderComponent from '../Slider';
import ShowLoc from '../../pages/map/show_loc';
import useSWR from 'swr';
import convertToPersianNumber from '../lib/convertPersianNumber';
import { IoEye, IoInfinite } from 'react-icons/io5';
import { getConfig } from '../../config';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import moment from 'jalali-moment';
import MapWithAccordion from '../ui/MapWithAccordion';
import ActivitySlider from '../activitySlider'
import { FaArrowRotateRight } from 'react-icons/fa6';

const BaseCard = ({ item, userTarget, fileJud = false }) => {
  const [clickedPosition, setClickedPosition] = useState({ lat: 35.6892, lng: 51.3890 });
  const [rotated, setRotated] = useState(false);

  const [imageSelected, setImageSelected] = useState('')

  const [selectItemsPdf, setSelectedItemPdf] = useState('')
  // const { data: dataPdf, isLoading: isLoadingPdf, error: errorPdf, mutate: mutatePdf } = useSWR(selectItemsPdf && `/v1/analyze/get_pdf_feedback?process_id=${selectItemsPdf}`)
  const { data: dataPdf, isLoading: isLoadingPdf, error: errorPdf, mutate: mutatePdf } = useSWR(selectItemsPdf && `/v2/analyze/get_pdf_feedback?process_id=${selectItemsPdf}`)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isOpenImageModal, onOpen: onOpenImageModal, onClose: onCloseImageModal } = useDisclosure()
  const { isOpen: isOpenCoordinate, onOpen: onOpenCoordinate, onClose: onCloseCoordinate } = useDisclosure()

  const settings = {

    infinite: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: window.innerWidth > 1500 ? window.innerWidth > 1650 ? window.innerWidth > 1750 ? window.innerWidth > 1850 ? window.innerWidth > 1950 ? window.innerWidth > 2050 ? '230px' : '220px' : '200' : '180px' : '160px' : '140' : window.innerWidth > 1400 ? '110px' : window.innerWidth > 1300 ? '100px' : window.innerWidth > 1200 ? '90px' : window.innerWidth > 1100 ? '80px' : window.innerWidth > 1000 ? '65px' : window.innerWidth > 900 ? '55px' : window.innerWidth > 800 ? '40px' : window.innerWidth > 700 ? '30px' : '120px',
    focusOnSelect: true,
    arrows: true,
    variableWidth: false,
    rtl: true,
  };


  const settingsVid = {

    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: '40px',   // Adjusts the space around the centered item
    focusOnSelect: true,
    arrows: false,
    variableWidth: false,
    rtl: false,
  };

  useEffect(() => {
    dataPdf?.urls?.map((item) => (
      window.open(item)
    ))
    setSelectedItemPdf('')
  }, [dataPdf])


  const handleDownloadPdf = (id) => {
    setSelectedItemPdf(id)
  }

  const toggleRotation = () => {
    setRotated(!rotated);
  };
  return (
    <VStack w={'100%'}>
      <Card width='100%' minH={'min-content'} backgroundColor="white">
        <CardBody as={VStack} alignItems={'start'} p={2}>
          <HStack alignItems={'start'} w={'100%'} justifyContent={'center'}>
            <HStack alignItems={'start'} w={'100%'} justifyContent={'center'}>
              <Box display="flex" alignItems="center" gap={1} position={'relative'}>
                <Image
                  cursor={'pointer'}
                  src={item?.best_match?.url}
                  alt="Green double couch with wooden legs"
                  borderRadius="50%"
                  h="50px"
                  w="60px"
                  border="2px"
                  borderColor="gray"
                  transition="transform 0.3s ease-in-out"
                  transform={rotated ? 'rotate(180deg)' : 'rotate(0deg)'}
                  onClick={e => {
                    setImageSelected(item?.best_match?.url)
                    onOpenImageModal()
                  }}
                />
                <IconButton position={'absolute'}
                  aria-label="Rotate image"
                  icon={<FaArrowRotateRight />}
                  onClick={toggleRotation}
                  variant={'ghost'}
                  top={'-10px'}
                  right={'-10px'}

                />
              </Box>
              <VStack w={'100%'} alignItems={'start'} gap={0}>
                <HStack gap={0}>
                  <Text color={'#64748B'} fontSize={'16px'}>نام: </Text>
                  <Text color={'#64748B'} fontSize={'16px'}>{item?.first_name}</Text>
                </HStack>
                <HStack gap={0}>
                  <Text color={'#64748B'} fontSize={'14px'}>نام خانوادگی:</Text>
                  <Text color={'#64748B'} fontSize={'14px'}>{item?.last_name}</Text>
                </HStack>
              </VStack>
            </HStack>

            {fileJud && <VStack w={'100%'} alignItems={'start'} pr={'20px'}>
              <Button as={Link} color={'#0F172A'} variant={'outline'} onClick={e => handleDownloadPdf(item?.id)} w={'150px'}>پرونده قضایی Pdf</Button>
              <Button as={Link} color={'#0F172A'} variant={'outline'} onClick={onOpen} w={'150px'}>پرونده قضایی Html</Button>
            </VStack>}
          </HStack>

          <HStack >
            <Text fontSize={'sm'} color={'#64748B'}>کد ملی:</Text>
            <Text fontSize={'12px'} color={'#1E293B'} fontWeight={'Regular'} >{convertToPersianNumber(item?.national_number)}</Text>
          </HStack>
          <HStack >
            <Text fontSize={'sm'} color={'#64748B'}>شناسه هویت:</Text>
            <Text fontSize={'12px'} color={'#1E293B'} fontWeight={'Regular'} >{convertToPersianNumber(item?.best_match?.identity_id)}</Text>
          </HStack>
          <HStack >
            <Text fontSize={'sm'} color={'#64748B'}>تلفن(ها):</Text>
            <Text fontSize={'12px'} color={'#1E293B'} fontWeight={'Regular'}>{convertToPersianNumber(item?.phone)}</Text>
          </HStack>
          <HStack >
            <Text fontSize={'sm'} color={'#64748B'}>آدرس منزل:</Text>
            <Text fontSize={'12px'} color={'#1E293B'} fontWeight={'Regular'}>{item?.address}</Text>
          </HStack>
          <HStack >
            <Text fontSize={'sm'} color={'#64748B'}>آدرس محل کار:</Text>
            {/* <Text fontSize={'12px'} color={'#1E293B'} fontWeight={'Regular'} >تهران،خیابان بهشتی </Text> */}
          </HStack>
          <HStack>
            <Text fontSize={'sm'} color={'#64748B'}>آخرین تاریخ:</Text>
            <Text fontSize={'xs'}>{convertToPersianNumber(moment(item?.created_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
          </HStack>
        </CardBody>
      </Card>
      <Card width='100%' minH={'min-content'} backgroundColor="white">
        <CardBody as={VStack} alignItems={'start'} p={2}>
          <Stack spacing='3' w={'100%'} borderColor={'gray.200'} p={2}>
            <Tabs w={'100%'} isFitted variant={'unstyled'} colorScheme='green'>
              <TabPanels >
                <TabPanel p={0}>


                  <ActivitySlider data={item?.related_items} onOpenCoordinate={onOpenCoordinate} setClickedPosition={setClickedPosition} />
                  <VStack>
                    {/* <HStack w={'100%'} alignItems={'start'} textAlign={'start'} dir='rtl' justifyContent={'start'}>
                    <Text fontSize={'12px'}><Text color={'#64748B'}>توضیحات:</Text> در این فیلم فرد متوجه حضور فرد فیلمبردار میشود و سعی میکند درگیری ایجاد کند.</Text>
                  </HStack> */}
                    <HStack>
                      <Text fontSize={'sm'}>فریم</Text>
                      <Text fontSize={'sm'} border={'1px'} w={'40px'} borderColor={'gray'} borderRadius={'5px'}>{convertToPersianNumber(1)}</Text>
                      <Text fontSize={'sm'}>از</Text>
                      <Text fontSize={'sm'}>{convertToPersianNumber(1)}</Text>
                    </HStack>
                  </VStack>
                </TabPanel>
                <TabPanel p={0}>
                  <SliderComponent item={userTarget?.find((val) => (val.elastic_id == item?.video_id))} settings={settingsVid} type={'vid'} />
                  <VStack h={'100%'} mt={'5px'}>
                    <HStack w={'100%'} alignItems={'center'} textAlign={'start'} dir='rtl' justifyContent={'center'}>
                      <Text fontSize={'sm'}>فریم</Text>
                      <Text fontSize={'sm'} border={'1px'} w={'40px'} borderColor={'gray'} borderRadius={'5px'} textAlign={'center'}>{convertToPersianNumber(1)}</Text>
                      <Text fontSize={'sm'}>از</Text>
                      <Text fontSize={'sm'}>{convertToPersianNumber(1)}</Text>
                    </HStack>
                  </VStack>
                </TabPanel>
                <TabPanel p={0} >
                  <Box position={'relative'} w={'100%'} height={'250px'} alignItems={'center'} justifyContent={'center'}>
                    <ShowLoc id={item?.id} />
                  </Box>
                </TabPanel>
                <TabPanel p={0}>
                  <Box as={Stack} alignItems={'center'} justifyContent={'center'} w={'100%'} height={'250px'} >
                    <Image src='./message.png' w={'50%'} />
                  </Box>
                </TabPanel>
                <TabPanel p={0}>
                  <Box as={Stack} alignItems={'center'} justifyContent={'center'} w={'100%'} height={'250px'} >
                    <Image src='./message.png' w={'50%'} />
                  </Box>
                </TabPanel>
                <TabPanel p={0}>
                  <Box as={Stack} alignItems={'center'} justifyContent={'center'} w={'100%'} height={'250px'} >
                    <Image src='./message.png' w={'50%'} />
                  </Box>
                </TabPanel>
              </TabPanels>

              <TabList mx={-2} border={'2px'} p={'5px'} borderColor={'gray.200'} shadow={'5px'} borderRadius={'5px'}>
                <VStack w={'100%'} >
                  {/* <HStack w={'100%'} >
                    <Tab _selected={{ color: 'white', bg: 'blue.600', borderRadius: '2px', px: 0 }} px={0} fontSize={'12px'} whiteSpace={'nowrap'} color={'#64748B'} >فریم هدف</Tab>
                    <Tab _selected={{ color: 'white', bg: 'blue.600', borderRadius: '2px', px: 0 }} px={0} fontSize={'12px'} whiteSpace={'nowrap'} color={'#64748B'}>ویدئو هدف</Tab>
                    <Tab _selected={{ color: 'white', bg: 'blue.600', borderRadius: '2px', px: 0 }} px={0} fontSize={'12px'} whiteSpace={'nowrap'} color={'#64748B'}>مکان فریم</Tab>
                  </HStack> */}
                  <HStack w={'100%'} >
                    <Tab _selected={{ color: 'white', bg: 'blue.600', borderRadius: '2px', px: 0 }} px={0} fontSize={'12px'} whiteSpace={'nowrap'} color={'#64748B'} position={'relative'}>
                      <Text position={'absolute'} borderRadius={'50px'} backgroundColor={'red'} w={'10px'} h={'10px'} fontSize={'xx-small'} alignItems={'center'} justifyContent={'center'} color={'white'} left={0} top={0}>{convertToPersianNumber(2)}</Text>
                      <Text>سوابق پیامکی</Text>
                    </Tab>
                    <Tab _selected={{ color: 'white', bg: 'blue.600', borderRadius: '2px', px: 0 }} px={0} fontSize={'12px'} whiteSpace={'nowrap'} color={'#64748B'}>سوابق قضایی</Tab>
                    <Tab _selected={{ color: 'white', bg: 'blue.600', borderRadius: '2px', px: 0 }} px={0} fontSize={'12px'} whiteSpace={'nowrap'} color={'#64748B'}>سوابق مکانی</Tab>
                  </HStack>
                </VStack>
              </TabList>
            </Tabs>
          </Stack>
        </CardBody>
      </Card>
      <Modal isOpen={isOpen} onClose={onClose} size={'4xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>پرونده قضایی</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack w={'100%'} alignItems={'start'} >
              <HStack w={'100%'} alignItems={'center'} justifyContent={'center'}><Text fontWeight={'bold'}>بسمه تبارک و تعالی</Text></HStack>
              <HStack><Text>مقام محترم قضایی</Text></HStack>
              <HStack><Text>سلام علیکم</Text></HStack>
              <HStack><Text>احتراما در راستای فصل .... ماده .... بند .... تبصره .... و فصل .... ماده .... بند .... تبصره .... قانون حجاب و عفاف </Text></HStack>
              <HStack><Text>شخص با مشخصات</Text></HStack>
              <HStack pr={'20px'}><Text>نام:</Text></HStack>
              <HStack pr={'20px'}><Text>نام خانوادگی:</Text></HStack>
              <HStack pr={'20px'}><Text>کد ملی:</Text></HStack>
              <HStack pr={'20px'}><Text>شماره تلفن 1:</Text></HStack>
              <HStack pr={'20px'}><Text>شماره تلفن 2:</Text></HStack>
              <HStack pr={'20px'}><Text>شماره تلفن 3:</Text></HStack>
              <HStack pr={'20px'}><Text>آدرس 1:</Text></HStack>
              <HStack pr={'20px'}><Text>آدرس 2:</Text></HStack>
              <HStack pr={'20px'}><Text>در موقیعت:</Text><Text>خیابان .... کوچه ....</Text></HStack>
              <HStack><Text>به صورت کشف حجاب توسط ضابط به مشخصات:</Text></HStack>
              <HStack pr={'20px'}><Text>نام:</Text></HStack>
              <HStack pr={'20px'}><Text>نام خانوادگی:</Text></HStack>
              <HStack pr={'20px'}><Text>کدملی:</Text></HStack>
              <HStack pr={'20px'}><Text>شماره تلفن:</Text></HStack>
              <HStack mb={'20px'}><Text>رویت گردیده و توسط دوربین نامبرده ثبت گردیده است  یا دوربین های انتظامی رویت گردیده است.</Text></HStack>
              <HStack><Text>تصاویری که ضبط گردیده است به شرح ذیل است :</Text></HStack>

              <Image src={getConfig()?.CDN_BASE_URL + item?.frame_url} w={'100px'} mb={'20px'} />
              <HStack><Text>ضمنا فیلم ضبط شده در آدرس سرور ضابط (اطلاعات فراجا ) برای حضرتعالی به نام کاربری : .... و رمز: .... قابل رویت است .</Text></HStack>
              <HStack><Text>ضمنان قبلا پیامک های هشدار در باره همین کشف حجاب به شرح ذیل برای نامبرده ارسال گردیده است .</Text></HStack>
              <TableContainer>
                <Table >
                  <Thead>
                    <Tr>
                      <Th>ردیف</Th>
                      <Th>تاریخ و ساعت ارسال پیامک</Th>
                      <Th >وضعیت پیامک ارسال شده</Th>
                      <Th>تاریخ و ساعت کشف حجاب</Th>
                      <Th>مکان کشف حجاب</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                  </Tbody>
                </Table>
              </TableContainer>
              <HStack my={'20px'}><Text>همچنین نامبرده دارای مستندات سوابق کشف حجاب به صورت ذیل می باشد</Text></HStack>
              <TableContainer>
                <Table >
                  <Thead>
                    <Tr>
                      <Th>ردیف</Th>
                      <Th>مکان کشف حجاب</Th>
                      <Th >توسط</Th>
                      <Th>تاریخ و ساعت </Th>
                      <Th>تصاویر</Th>
                      <Th>متسندات فیلمی</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                  </Tbody>
                </Table>
              </TableContainer>

              <HStack my={'20px'}><Text>ضمنا نامبرده دارای سوابق قضایی در زمینه کشف حجاب به صورت ذیل می باشد</Text></HStack>

              <TableContainer>
                <Table >
                  <Thead>
                    <Tr>
                      <Th>ردیف</Th>
                      <Th>تاریخ و ساعت کشف حجاب</Th>
                      <Th >مکان</Th>
                      <Th>تاریخ ارسال پرونده به دادسرا </Th>
                      <Th>شعبه</Th>
                      <Th>قاضی</Th>
                      <Th>حکم</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                    <Tr>
                      <Td></Td>
                      <Td></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                      <Td ></Td>
                    </Tr>
                  </Tbody>
                </Table>
              </TableContainer>

            </VStack>
          </ModalBody>

        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenCoordinate} onClose={onCloseCoordinate} size={'2xl'}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <ModalBody>
            <MapWithAccordion setClickedPosition={setClickedPosition} clickedPosition={clickedPosition} />

          </ModalBody>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenImageModal} onClose={onCloseImageModal}>
        <ModalOverlay />
        <ModalContent bg="transparent" boxShadow="none" borderRadius="0" overflow="hidden">
          <ModalBody>
            <Box border={'4px'} borderColor={'white'} w={'fit-content'}>

              <Image src={imageSelected} w={'200px'} />
            </Box>
          </ModalBody>

        </ModalContent>
      </Modal>

    </VStack>
  )
}

export default BaseCard
