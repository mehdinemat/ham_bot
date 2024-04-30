import React from 'react'
import { Card, CardHeader, CardBody, CardFooter, Image, Stack, Heading, Text, Divider, ButtonGroup, Button, VStack, HStack, IconButton, Grid, GridItem, Box } from '@chakra-ui/react'
import convertToPersianNumber from '../lib/convertPersianNumber'
import { IoCheckmark, IoDownloadOutline, IoBandageOutline } from "react-icons/io5";
import { AiOutlineDelete } from "react-icons/ai";
import { IoMdLocate } from "react-icons/io";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from 'jalali-moment';
import { BooleanParam, NumberParam, useQueryParams, withDefault } from 'use-query-params';
import { Link } from 'react-router-dom';
const settings = {

  infinite: false,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
  centerMode: true,
  centerPadding: '40px',   // Adjusts the space around the centered item
  focusOnSelect: true,
  arrows: false,
  variableWidth: false,
  rtl: true,
};

const cdn = 'https://cdn.d.aiengines.ir/'


const FaceCard = ({ item }) => {

  const [filters, setFilters] = useQueryParams({
    gender: withDefault(BooleanParam, false),
    hijab: withDefault(BooleanParam, false),
    findface: withDefault(BooleanParam, false),
    alavi: withDefault(BooleanParam, false),
    detect: withDefault(BooleanParam, false),
    resolution: withDefault(BooleanParam, false)

  })

  return (
    <Card borderRadius={'5px'} w={'100%'} h={'100%'}>

      <CardBody p={0} backgroundColor={'#404099'} borderRadius={'5px'} alignItems={'baseline'}>
        <Grid
          p={'5px'}
          templateAreas={`"main frame alavi alavi find find""main rezo alavi alavi find find"`}
          templateRows='repeat(2, 1fr)'
          templateColumns='repeat(6, 1fr)'
          gap={2}
          height={'100%'}
        >
          <GridItem area={'main'} as={Stack} position={'relative'} >
            <Image
              border={'1px'}
              borderColor={'white'}
              w={'100%'}
              h={'100%'}
              fit={'cover'}
              src={cdn + item?.frame_url}
              alt='Green double couch with wooden legs'
              borderRadius='md'
            />
            <VStack position={'absolute'} bottom={'0'} p={2} w={'100%'} alignItems={'start'} justifyContent={'start'}>
              <Text color={'white'}>فریم {item?.track_id}</Text>
              <VStack w={'100%'} alignItems={'start'}>
                <Text color={'white'} fontSize={'xs'}>زمان:</Text>
                <Text color={'white'} fontSize={'xs'} pr={'10px'}>{convertToPersianNumber(moment(item?.created_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
              </VStack>
              <HStack>
                {filters.gender && <Text pr={'5px'} color={'white'}>{!filters.detect ? item?.gender_can : item?.gender}</Text>}
                {filters.hijab && <Text borderRight={'1px'} pr={'5px'} color={'white'}>{!filters.detect ? item?.hijab_can : item?.hijab}</Text>}
              </HStack>
            </VStack>

          </GridItem>
          <GridItem height={'100%'} as={Stack} position={'relative'} area={'frame'}>
            <Image
              height={'100%'}
              border={'1px'}
              borderColor={'white'}
              w={'50%'}
              fit={'cover'}
              src={`${cdn}${item?.face_url}`}
              alt='Green double couch with wooden legs'
              borderRadius='md'
            />
          </GridItem>
          <GridItem height={'100%'} as={Stack} position={'relative'} area={'rezo'}>
            {(filters.resolution && !filters.detect) && <Link target='_blank' to={`${cdn}${item?.sr_face_url}`}><Image
              height={'100%'}
              border={'1px'}
              borderColor={'white'}
              w={'50%'}
              fit={'cover'}
              src={`${cdn}${item?.sr_face_url}`}
              alt='Green double couch with wooden legs'
              borderRadius='md'
            /></Link>}
            {(filters.resolution && !filters.detect) && <Text position={'absolute'} bottom={'0'} p={2} color={'white'} boxShadow={10} shadow={10} textShadow={10}>سوپر رزولوشن</Text>}
          </GridItem>
          <GridItem area={'alavi'} px={'20px'}>
            {(!filters?.detect && !!filters?.alavi) && <Stack
              height={'30px'} pt={'20px'} pb={'10px'}>
              <Text color={'white'} w={'100%'} textAlign={'start'} >مدل علوی:</Text>
            </Stack>}
            {(!filters?.detect && !!filters?.alavi) && <Stack className="slider-container" h="calc(100% - 30px)"  >
              <Slider {...settings} >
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
                        </VStack>
                      </VStack>
                    </Box>
                  ))
                }

              </Slider>
            </Stack>}

          </GridItem>
          <GridItem area={'find'}  px={'20px'}>
            {(!filters?.detect && !!filters?.findface) && <Stack
              height={'30px'} pt={'20px'} pb={'10px'}>
              <Text color={'white'} w={'100%'} textAlign={'start'} >مدل پیدا کردن چهره:</Text>
            </Stack>}
            {(!filters?.detect && !!filters?.findface) && <Stack className="slider-container" h="calc(100% - 30px)" >
              <Slider {...settings} >
                {console.log(item?.identification_result?.find((it) => (
                  it?.method == 'findface'
                ))?.identities)}
                {
                  item?.identification_result?.find((it) => (
                    it?.method == 'findface'
                  ))?.identities?.map((iden) => (
                    <Box h="80%">
                      <VStack justifyContent={'space-between'} h={'100%'} w={'100%'}>
                        <Image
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
                          <Text color={'white'} fontSize={'xs'}>{iden?.name}</Text>
                          <Text color={'white'} fontSize={'xs'}>:نام</Text>
                        </HStack>
                        <HStack w={'100%'}>
                          <Text color={'white'} fontSize={'xs'}>{iden?.confidence.toFixed(4)}</Text>
                          <Text color={'white'} fontSize={'xs'}>:اعتماد</Text>
                        </HStack>
                        </VStack>
                        </VStack>
                    </Box>
                  ))
                }
              </Slider>
            </Stack>}
          </GridItem>

        </Grid>
      </CardBody>
    </Card>
  )
}

export default FaceCard
