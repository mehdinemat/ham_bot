import { Box, Button, ButtonGroup, Card, CardBody, CardFooter, CardHeader, Divider, HStack, Heading, Image, Link, Stack, Tab, TabList, TabPanel, TabPanels, Tabs, Text, VStack } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import SliderComponent from '../Slider';
import ShowLoc from '../../pages/map/show_loc';
import useSWR from 'swr';

const BaseCard = ({ item, userTarget, fileJud = false }) => {

  const [selectItemsPdf, setSelectedItemPdf] = useState('')
  const { data: dataPdf, isLoading: isLoadingPdf, error: errorPdf, mutate: mutatePdf } = useSWR(selectItemsPdf && `/v1/analyze/get_pdf_feedback?process_id=${selectItemsPdf}`)

  const settings = {

    infinite: false,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    centerMode: false,
    centerPadding: '40px',   // Adjusts the space around the centered item
    focusOnSelect: true,
    arrows: false,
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
    console.log(dataPdf)
    dataPdf?.urls?.map((item) => (
      window.open(item)
    ))
    setSelectedItemPdf('')
  }, [dataPdf])


  const handleDownloadPdf = (id) => {
    setSelectedItemPdf(id)
  }

  return (
    <Card maxW='md' h={'600px'} backgroundColor="#404099">
      <CardBody as={VStack} w={'100%'} alignItems={'start'}>
        <HStack alignItems={'start'} w={'100%'} justifyContent={'center'}>
          <HStack alignItems={'start'} w={'100%'} justifyContent={'center'}>
            <Image
              src={'https://cdn.d.aiengines.ir/' + item?.profile_url}
              alt='Green double couch with wooden legs'
              borderRadius='50%'
              h={'50px'}
              w={'50px'}
            />
            <VStack w={'100%'} alignItems={'start'} gap={0}>
              <HStack gap={0}>
                <Text fontWeight={'bold'} color={'white'}>نام:</Text>
                <Text fontWeight={'bold'} color={'white'}>{item?.first_name}</Text>
              </HStack>
              <HStack gap={0}>
                <Text color={'white'}>نام خانوادگی:</Text>
                <Text color={'white'}>{item?.last_name}</Text>
              </HStack>
            </VStack>
          </HStack>
          <VStack w={'100%'} alignItems={'start'} pr={'20px'}>
            <Button as={Link} textColor={'white'} variant={'outline'} onClick={e => handleDownloadPdf(item?.id)}>پرونده قضایی Pdf</Button>
            <Button as={Link} textColor={'white'} variant={'outline'}>پرونده قضایی Html</Button>
          </VStack>
        </HStack>
        <HStack >
          <Text fontSize={'sm'} color={'white'}>کد ملی:</Text>
          <Text fontSize={'sm'} color={'white'}>{item?.national_number}</Text>
        </HStack>
        <HStack >
          <Text fontSize={'sm'} color={'white'}>تلفن(ها):</Text>
          <Text fontSize={'sm'} color={'white'}>{item?.phone}</Text>
        </HStack>
        <HStack >
          <Text fontSize={'sm'} color={'white'}>آدرس منزل:</Text>
          <Text fontSize={'sm'} color={'white'}>{item?.address}</Text>
        </HStack>
        <HStack >
          <Text fontSize={'sm'} color={'white'}>آدرس محل کار:</Text>
          <Text fontSize={'sm'} color={'white'} >تهران،خیابان بهشتی </Text>
        </HStack>
        {/* <HStack >
          <Text  fontSize={'sm'} color={'white'}>سوابق قضایی:</Text>
          <Text fontSize={'sm'} >یکبار سابقه کشف حجاب </Text>
        </HStack> */}
        <Stack spacing='3' w={'100%'} borderColor={'gray.200'} p={2}>
          <Tabs w={'100%'} isFitted variant={'unstyled'} colorScheme='green'>
            <TabList mx={-2} border={'2px'} p={'10px'} borderColor={'gray.200'} shadow={'5px'} borderRadius={'5px'}>
              <VStack w={'100%'} >
                <HStack w={'100%'} >
                  <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }} fontSize={'10px'} whiteSpace={'nowrap'} color={'white'} >فریم هدف</Tab>
                  <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }} fontSize={'10px'} whiteSpace={'nowrap'} color={'white'}>ویدئو هدف</Tab>
                  <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }} fontSize={'10px'} whiteSpace={'nowrap'} color={'white'}>مکان فریم</Tab>
                </HStack>
                <HStack w={'100%'} >
                  <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }} fontSize={'10px'} whiteSpace={'nowrap'} color={'white'}>سوابق پیامکی</Tab>
                  <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }} fontSize={'10px'} whiteSpace={'nowrap'} color={'white'}>سوابق قضایی</Tab>
                  <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }} fontSize={'10px'} whiteSpace={'nowrap'} color={'white'}>سوابق مکانی</Tab>
                </HStack>
              </VStack>
            </TabList>

            <TabPanels>
              <TabPanel>
                <SliderComponent item={item} settings={settings} type={'pic'} />
              </TabPanel>
              <TabPanel>
                <SliderComponent item={userTarget?.find((val) => (val.id == item?.video_id))} settings={settingsVid} type={'vid'} />
              </TabPanel>
              <TabPanel  >
                <Box position={'relative'} w={'100%'} height={'250px'} alignItems={'center'} justifyContent={'center'}>
                  <ShowLoc id={item?.id} />
                </Box>
              </TabPanel>
              <TabPanel>
                <Box as={Stack} alignItems={'center'} justifyContent={'center'} w={'100%'} height={'250px'} >
                  <Image src='./message.png' w={'50%'} />
                </Box>
              </TabPanel>
              <TabPanel>
                <Box as={Stack} alignItems={'center'} justifyContent={'center'} w={'100%'} height={'250px'} >
                  <Image src='./message.png' w={'50%'} />
                </Box>
              </TabPanel>
              <TabPanel>
                <Box as={Stack} alignItems={'center'} justifyContent={'center'} w={'100%'} height={'250px'} >
                  <Image src='./message.png' w={'50%'} />
                </Box>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Stack>
      </CardBody>
    </Card>
  )
}

export default BaseCard
