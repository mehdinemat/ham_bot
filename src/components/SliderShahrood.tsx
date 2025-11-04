import { Avatar, Box, Center, Flex, Grid, HStack, Icon, IconButton, Image, Stack, Text, Tooltip, VStack } from '@chakra-ui/react'
import React, { useState } from 'react'
import { FiEdit2 } from 'react-icons/fi';
import { IoArrowBack, IoPersonOutline } from 'react-icons/io5';
import { MdArrowOutward, MdOutlineErrorOutline } from 'react-icons/md';
import Slider from "react-slick";

const colors = ['red', 'green']

function SafeImage({ src, alt }) {
  const [isError, setIsError] = useState(false);

  return (
    <Box
      height="160px"
      width="150px"
      border="2px solid"
      borderColor="gray.200"
      borderRadius="15px"
      overflow="hidden"
      position="relative"
      _hover={{ shadow: "md" }}
      sx={{
        transition: "transform 0.3s ease-in-out",
        "&:hover": { transform: "scale(1.05)" },
      }}
    >
      {!isError ? (
        <Image
          src={src}
          alt={alt}
          height="100%"
          width="100%"
          objectFit="cover"
          onError={() => setIsError(true)}
        />
      ) : (
        <Center as={VStack} h="100%" w="100%" bg="gray.50">
          <Icon as={MdOutlineErrorOutline} />
          <Text color="gray.500" fontSize="sm">
            تصویر یافت نشد
          </Text>
        </Center>
      )}
    </Box>
  );
}


const SliderShahrood = ({ item, settings, bts = false, color = '' }) => {

  const [isError, setIsError] = useState(false);


  function getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  return (
    true ?
      <Grid templateColumns='repeat(3, 1fr)' gap={'30px'}>
        {
          item?.identity?.map((iden, index) => (

            <Box h="100%" w="100%" key={index} px="0px" role="group" py={'10px'}>
              <VStack
                justifyContent="space-between"
                h="fit-content"
                w="fit-content"
                position="relative"
              >
                <SafeImage
                  key={index}
                  src={iden?.rokn_abadi?.face_urls?.[0]?.url}
                  alt={`تصویر ${index + 1}`}
                />

                {/* Your target box */}
                <Box
                  position="absolute"
                  top="5px"
                  right="5px"
                  w="40px"
                  h="40px"
                  borderRadius="50%"
                  _groupHover={{
                    background: "rgba(197, 194, 194, 0.41)",
                  }}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  {/* The icon that only appears on group hover */}
                  <Box
                    opacity="0"
                    _groupHover={{ opacity: 1 }}
                    transition="opacity 0.2s"
                  >
                    <MdArrowOutward size="20px" color='white' cursor={'pointer'} onClick={e => window.open(iden?.rokn_abadi?.face_urls?.[0]?.url, '_blank')} />
                  </Box>
                </Box>
                {/* The glass footer */}
                <Box
                  h="40px"
                  w="100%"
                  background="rgba(219, 38, 38, 0.03)"
                  backdropFilter="blur(6.2px)"
                  position="absolute"
                  bottom="0px"
                  borderBottomRadius="15px"
                  overflow="hidden"
                  boxShadow="inset 0 1px 0 rgba(255, 255, 255, 0.2)"
                  transition="all 0.3s ease"
                  _groupHover={{
                    h: '40px', // collapse when parent (image area) is hovered
                    bottom: '-45px',
                    background: 'rgba(109, 106, 82, 0.71)',
                    opacity: 1,
                    zIndex: '-90'
                  }}
                >
                  <VStack gap={0} mt="0" px="10px" pt={'5px'} >
                    <HStack w="100%">
                      <Text color="white" fontSize="xs" fontWeight="bold">
                        نام:
                      </Text>
                      <Tooltip label={iden?.rokn_abadi?.name}>
                        <Text color="white" w="100%" fontSize="xs">
                          {iden?.rokn_abadi?.name?.substring(0, 5)}
                        </Text>
                      </Tooltip>
                    </HStack>

                    <HStack w="100%">
                      <Text color="white" fontSize="xs" zIndex={99} fontWeight="bold">
                        اعتماد:
                      </Text>
                      <Text color="white" w="100%" fontSize="xs">
                        {iden?.rokn_abadi?.face_urls?.[0]?.conf?.toFixed(4)}
                      </Text>
                    </HStack>

                    {bts && (
                      <HStack w="100%">
                        <Box
                          height="15px"
                          width="15px"
                          backgroundColor={colors?.[getRandomInt(2)]}
                          borderRadius="50px"
                        />
                        <Text color="black" fontSize="xs" dir="rtl" whiteSpace="nowrap">
                          تست BTS:
                        </Text>
                      </HStack>
                    )}
                  </VStack>
                </Box>
              </VStack>
            </Box>
          ))
        }

      </Grid> :
      <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>
  )
}

export default SliderShahrood
