import { Button, ButtonGroup, Card, CardBody, CardFooter, CardHeader, Divider, HStack, Heading, Image, Stack, Tab, TabList, TabPanel, TabPanels, Tabs, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import SliderComponent from '../Slider';

const BaseCard = ({ item }) => {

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

  return (
    <Card maxW='sm'>
      {console.log(item)}
      <CardBody as={VStack} w={'100%'} alignItems={'start'}>
        <HStack alignItems={'start'} w={'100%'} justifyContent={'center'}>
          <Image
            src='https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80'
            alt='Green double couch with wooden legs'
            borderRadius='50%'
            h={'50px'}
            w={'50px'}
          />
          <VStack w={'100%'} alignItems={'start'} gap={0}>
            <HStack gap={0}>
              <Text fontWeight={'bold'}>نام:</Text>
              <Text fontWeight={'bold'}>{item?.first_name}</Text>
            </HStack>
            <HStack gap={0}>
              <Text color={'gray'}>نام خانوادگی:</Text>
              <Text color={'gray'}>{item?.last_name}</Text>
            </HStack>
          </VStack>
        </HStack>
        <HStack >
          <Text color={'gray'} fontSize={'sm'}>کد ملی:</Text>
          <Text fontSize={'sm'}>{item?.national_number}</Text>
        </HStack>
        <HStack >
          <Text color={'gray'} fontSize={'sm'}>تلفن(ها):</Text>
          <Text fontSize={'sm'}>{item?.phone}</Text>
        </HStack>
        <HStack >
          <Text color={'gray'} fontSize={'sm'}>آدرس منزل:</Text>
          <Text fontSize={'sm'}>{item?.address}</Text>
        </HStack>
        <HStack >
          <Text color={'gray'} fontSize={'sm'}>آدرس محل کار:</Text>
          <Text fontSize={'sm'}>تهران،خیابان بهشتی </Text>
        </HStack>
        <HStack >
          <Text color={'gray'} fontSize={'sm'}>سوابق قضایی:</Text>
          <Text fontSize={'sm'}>یکبار سابقه کشف حجاب </Text>
        </HStack>
        <Stack spacing='3' w={'100%'} borderTop={'1px'} borderColor={'gray.200'} p={2}>
          <Tabs w={'100%'} isFitted variant={'unstyled'} colorScheme='green'>
            <TabList mx={-2}>
              <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }} fontSize={'14px'}>فریم هدف</Tab>
              <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }}>ویدئو هدف</Tab>
              <Tab _selected={{ color: 'white', bg: 'blue.500', borderRadius: '2px' }}>مکان فریم</Tab>
            </TabList>

            <TabPanels>
              <TabPanel>
                <SliderComponent item={item} settings={settings} type={true} />
              </TabPanel>
              <TabPanel>
                <SliderComponent item={item} settings={settings} type={true} />
              </TabPanel>
              <TabPanel>
                <p>three!</p>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Stack>
      </CardBody>
    </Card>
  )
}

export default BaseCard
