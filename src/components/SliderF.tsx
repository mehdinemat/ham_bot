import { Box, HStack, Image, Stack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import Slider from "react-slick";

const colors = ['red', 'green']


const SliderF = ({ item, settings, bts = false, color = '' }) => {

  console.log(item, 'this is item')

  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }


  // const settings = {

  //   infinite: false,
  //   speed: 500,
  //   slidesToShow: 2,
  //   slidesToScroll: 1,
  //   centerMode: true,
  //   centerPadding: '40px',   // Adjusts the space around the centered item
  //   focusOnSelect: true,
  //   arrows: false,
  //   variableWidth: false,
  //   rtl: true,
  // };

  return (
    item?.identification_result?.find((it) => (
      it?.method == "findface"
    ))?.identities.length > 0 ?
      <Slider {...settings} >
        {
          item?.identification_result?.find((it) => (
            it?.method == "findface"
          ))?.identities?.map((iden) => (
            <Box h="100%" w={'100%'}>
              <VStack justifyContent={'space-between'} h={'100%'} w={'100%'}>
                <Image
                  height="100%" // This makes the image take the full height of the Box
                  border="1px"
                  borderColor="white"
                  w="100%"
                  fit="fill"
                  src={iden?.image_url}
                  alt="Green double couch with wooden legs"
                  borderRadius="md"
                />
                <VStack gap={0}>
                  <HStack w={'100%'}>
                    <Text color={'white'} w={'100%'} fontSize={'xs'}>{iden?.name}</Text>
                    <Text color={'white'} fontSize={'xs'}>:نام</Text>
                  </HStack>
                  <HStack w={'100%'}>
                    <Text color={'white'} w={'100%'} fontSize={'xs'}>{iden?.confidence?.toFixed(4)}</Text>
                    <Text color={'white'} fontSize={'xs'}>:اعتماد</Text>
                  </HStack>
                  {bts && <HStack w={'100%'}>
                    <Box height={'15px'} width={'15px'} backgroundColor={colors?.[getRandomInt(2)]} borderRadius={'50px'}></Box>
                    <Text color={'white'} fontSize={'xs'} dir='rtl' whiteSpace={'nowrap'}>تست BTS:</Text>
                  </HStack>}
                </VStack>
              </VStack>
            </Box>
          ))
        }

      </Slider> :
      <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'white'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>
  )
}

export default SliderF
