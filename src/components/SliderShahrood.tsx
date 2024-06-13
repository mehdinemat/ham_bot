import { Box, HStack, Image, Stack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import Slider from "react-slick";

const colors = ['red', 'green']


const SliderShahrood = ({ item, settings, bts = false, color = '' }) => {

  console.log(item, 'this is item')

  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  return (
    item?.identification_result?.find((it) => (
      it?.method == "shahrood"
    ))?.identities.length > 0 ?
      <Slider {...settings} >
        {
          item?.identification_result?.find((it) => (
            it?.method == "shahrood"
          ))?.identities?.map((iden, index) => (
            <Box h="100%" w={'100%'} key={index}>
              <VStack justifyContent={'space-between'} h={'200px'} w={'100%'} borderRadius="md"
                >
                <Image
                  height="100px"
                  border="1px"
                  borderColor="gray.200"
                  w="80px"
                  fit="fill"
                  src={iden?.image_url}
                  sx={{
                    transition: 'transform 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'scale(1.4)',  // 10% zoom on hover
                    },
                  }}
                />
                <VStack gap={0} mt={'40px'}>
                  <HStack w={'100%'}>
                    <Text color={'black'} w={'100%'} fontSize={'xs'}>{iden?.name}</Text>
                    <Text color={'black'} fontSize={'xs'}>:نام</Text>
                  </HStack>
                  <HStack w={'100%'}>
                    <Text color={'black'} w={'100%'} fontSize={'xs'}>{iden?.confidence?.toFixed(4)}</Text>
                    <Text color={'black'} fontSize={'xs'} zIndex={99}>:اعتماد</Text>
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

      </Slider> :
      <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>
  )
}

export default SliderShahrood
