import { Box, HStack, Image, Popover, PopoverArrow, PopoverBody, PopoverContent, PopoverTrigger, Stack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import Slider from "react-slick";
import { getConfig } from '../config';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';

const colors = ['red', 'green']
const SliderComponent = ({ item, settings, type = 'base', bts = false, color = '' }) => {

  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  return (
    type == 'base' ? item?.identification_result?.find((it) => (
      it?.method == 'alavi'
    ))?.identities.length > 0 ?
      <Slider {...settings} >
        {
          item?.identification_result?.find((it) => (
            it?.method == 'alavi'
          ))?.identities?.map((iden, index) => (
            <Box h="80%" key={index}>
              <VStack justifyContent={'space-between'} h={'200px'} w={'100%'}>
                <Image
                  height="100px"
                  border="1px"
                  borderColor="gray.200"
                  w="80px"
                  fit="fill"
                  src={iden?.image_url}
                  alt="Green double couch with wooden legs"
                  borderRadius="md"
                  sx={{
                    transition: 'transform 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'scale(1.4)',  // 10% zoom on hover
                    },
                  }}
                />
                <VStack gap={0}>
                  <HStack w={'100%'}>
                    <Text color={'black'} w={'100%'} fontSize={'xs'}>{iden?.name}</Text>
                    <Text color={'black'} fontSize={'xs'}>:نام</Text>
                  </HStack>
                  <HStack w={'100%'}>
                    <Text color={'black'} w={'100%'} fontSize={'xs'}>{iden?.confidence?.toFixed(4)}</Text>
                    <Text color={'black'} fontSize={'xs'}>:اعتماد</Text>
                  </HStack>
                  {bts && <HStack w={'100%'}>
                    <Box height={'15px'} width={'15px'} backgroundColor={colors?.[getRandomInt(2)]} borderRadius={'50px'}></Box>
                    <Text color={'black'} fontSize={'xs'} dir='rtl' whiteSpace={'nowrap'}>تست BTS:</Text>
                  </HStack>}
                </VStack>
              </VStack>
            </Box>
          ))
        }

      </Slider> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack> : type == 'pic' ? <Slider {...settings} >
        {
          <Box h="80%">
            <VStack justifyContent={'space-between'} h={'200px'} w={'100%'} gap={0}>
              <HStack w={'100%'}>
                <Zoom >
                  <Image
                    height="150px"
                    border="1px"
                    borderColor="gray.200"
                    w="120px"
                    fit="cover"
                    src={getConfig()?.CDN_BASE_URL + item?.frame_url}
                    alt="Green double couch with wooden legs"
                    borderRadius="md"
                  />
                </Zoom>
                <Zoom >

                  <Image
                    height="80px"
                    border="1px"
                    borderColor="white"
                    w="60px"
                    fit="cover"
                    src={getConfig()?.CDN_BASE_URL + item?.face_url}
                    alt="Green double couch with wooden legs"
                    borderRadius="md"
                  />
                </Zoom>

              </HStack>
              <VStack gap={0}>
                <HStack w={'100%'}>
                </HStack>
                <HStack w={'100%'}>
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
                  src={getConfig()?.CDN_BASE_URL + item?.proc_path}
                  controls
                />
              </HStack>
              <VStack gap={0}>
                <HStack w={'100%'}>
                </HStack>
                <HStack w={'100%'}>
                </HStack>
              </VStack>
            </VStack>
          </Box>
        }

      </Slider>

  )
}

export default SliderComponent
