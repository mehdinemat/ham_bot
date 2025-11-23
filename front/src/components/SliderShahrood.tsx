import { Avatar, Badge, Box, Center, Flex, Grid, HStack, Icon, IconButton, Image, Progress, Stack, Text, Tooltip, VStack } from '@chakra-ui/react'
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
      shadow={'sm'}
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
          <Icon as={MdOutlineErrorOutline} fontSize={'22px'} />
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

  const getConfidenceColor = (value) => {
    if (value >= 0.9) return "green.400";
    if (value >= 0.7) return "yellow.400";
    return "red.400";
  };

  const getConfidenceLabel = (value) => {
    if (value >= 0.9) return "خیلی مطمئن";
    if (value >= 0.7) return "نسبتاً مطمئن";
    return "کم اعتماد";
  };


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
                  shadow={'md'}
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
                  h="50px"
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
                    h: '50px', // collapse when parent (image area) is hovered
                    bottom: '-50px',
                    background: 'rgba(109, 106, 82, 0.71)',
                    opacity: 1,
                    zIndex: '-90'
                  }}
                >
                  <VStack gap={0} mt="0" px="10px" pt={'5px'} h={'100%'} >

                    <VStack align="stretch" spacing={1} w="100%" h={'100%'}>
                      {/* Name */}
                      <HStack justify="space-between" w="100%">
                        <Text color="gray.200" fontSize="xs" fontWeight="bold">
                          نام:
                        </Text>
                        <Tooltip label={iden?.rokn_abadi?.name || "نام نامشخص"} hasArrow bg="gray.700" color="white">
                          <Text
                            color="white"
                            fontSize="xs"
                            fontWeight="medium"
                            textAlign="start"
                            maxW="100px"
                            whiteSpace="nowrap"
                            overflow="hidden"
                            textOverflow="ellipsis"
                          >
                            {iden?.rokn_abadi?.name || "نام نامشخص"}
                          </Text>
                        </Tooltip>
                      </HStack>

                      {/* Confidence */}
                      <HStack justify="space-between" w="100%">
                        <Text color="white" fontSize="xs" fontWeight="bold">
                          اعتماد:
                        </Text>
                        <Box position="relative" w="100%" h="16px" borderRadius="5px" overflow="hidden" >
                          <Progress
                            border={'1px'}
                            borderColor={'gray.300'}
                            value={(iden?.rokn_abadi?.face_urls?.[0]?.conf || 0) * 100}
                            size="sm"
                            borderRadius="full"
                            colorScheme={
                              (iden?.rokn_abadi?.face_urls?.[0]?.conf || 0) >= 0.8
                                ? "green"
                                : (iden?.rokn_abadi?.face_urls?.[0]?.conf || 0) >= 0.7
                                  ? "yellow"
                                  : "red"
                            }
                            bgColor={'gray.100'}
                            h="100%"
                          />
                          <Text
                            position="absolute"
                            top="0"
                            left="0"
                            right="-10px"
                            bottom="0"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            fontSize="10px"
                            fontWeight="bold"
                            color="white"
                          >
                            {((iden?.rokn_abadi?.face_urls?.[0]?.conf || 0) * 100).toFixed(1)}%
                          </Text>
                        </Box>
                      </HStack>

                      {/* Progress bar with percent label inside */}

                    </VStack>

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
