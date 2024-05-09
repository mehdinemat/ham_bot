import { Box, HStack, Image, Stack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import Slider from "react-slick";

const colors = ['red', 'green']


const SliderComponent = ({ item, settings, type = 'base', bts = false, color = '' }) => {

  console.log(item)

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

  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  return (
    type == 'base' ? item?.identification_result?.find((it) => (
      it?.method == 'alavi'
    ))?.identities.length > 0 ?
      <Slider {...settings} >
        {console.log(item?.identification_result)}
        {
          item?.identification_result?.find((it) => (
            it?.method == 'alavi'
          ))?.identities?.map((iden) => (
            <Box h="80%">
              <VStack justifyContent={'space-between'} h={'100%'} w={'100%'}>
                <Image
                  height="100%" // This makes the image take the full height of the Box
                  border="1px"
                  borderColor="white"
                  w="100%"
                  fit="cover"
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

      </Slider> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'white'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack> : type == 'pic' ? <Slider {...settings} >
        {
          <Box h="80%">
            <VStack justifyContent={'space-between'} h={'100%'} w={'100%'} gap={0}>
              <HStack w={'100%'}>
                <Image
                  height="90%" // This makes the image take the full height of the Box
                  border="1px"
                  borderColor="white"
                  w="70%"
                  fit="cover"
                  src={'https://cdn.d.aiengines.ir/' + item?.frame_url}
                  alt="Green double couch with wooden legs"
                  borderRadius="md"
                />
                <Image
                  height="40px" // This makes the image take the full height of the Box
                  border="1px"
                  borderColor="white"
                  w="40px"
                  fit="cover"
                  src={'https://cdn.d.aiengines.ir/' + item?.face_url}
                  alt="Green double couch with wooden legs"
                  borderRadius="md"
                />
              </HStack>
              <VStack gap={0}>
                <HStack w={'100%'}>
                  {/* <Text color={'white'} w={'100%'} fontSize={'xs'}>{iden?.name}</Text> */}
                  {/* <Text color={'white'} fontSize={'xs'}>:نام</Text> */}
                </HStack>
                <HStack w={'100%'}>
                  {/* <Text color={'white'} w={'100%'} fontSize={'xs'}>{iden?.confidence?.toFixed(4)}</Text> */}
                  {/* <Text color={'white'} fontSize={'xs'}>:اعتماد</Text> */}
                </HStack>
              </VStack>
            </VStack>
          </Box>
        }

      </Slider> :
      <Slider {...settings} >
        {


          <Box h="100%">
            <VStack justifyContent={'space-between'} h={'50%'} w={'100%'} gap={0}>
              <HStack w={'100%'}>

                <Box
                  as='video'
                  height={'200px'}
                  w={'100%'}
                  src={'https://cdn.d.aiengines.ir/' + item?.proc_path}
                  controls
                />
              </HStack>
              <VStack gap={0}>
                <HStack w={'100%'}>
                  {/* <Text color={'white'} w={'100%'} fontSize={'xs'}>{iden?.name}</Text> */}
                  {/* <Text color={'white'} fontSize={'xs'}>:نام</Text> */}
                </HStack>
                <HStack w={'100%'}>
                  {/* <Text color={'white'} w={'100%'} fontSize={'xs'}>{iden?.confidence?.toFixed(4)}</Text> */}
                  {/* <Text color={'white'} fontSize={'xs'}>:اعتماد</Text> */}
                </HStack>
              </VStack>
            </VStack>
          </Box>

        }

      </Slider>

  )
}

export default SliderComponent
