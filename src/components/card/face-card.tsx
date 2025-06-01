import React, { useEffect, useState } from 'react'
import { Card, CardHeader, CardBody, CardFooter, Image, Stack, Heading, Text, Divider, ButtonGroup, Button, VStack, HStack, IconButton, Grid, GridItem, Box, Checkbox, RadioGroup, Radio, useToast, Popover, PopoverTrigger, PopoverContent, PopoverArrow, PopoverBody } from '@chakra-ui/react'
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
import SliderComponent from '../../components/Slider'
import SliderF from '../../components/SliderF'
import SliderShahrood from '../../components/SliderShahrood'
import useSWRMutation from 'swr/mutation';
import { BASE_URL } from '../../api';
import axios from 'axios';
import { getConfig } from '../../config';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import { FaChildDress } from 'react-icons/fa6';
import { BsGenderAmbiguous } from 'react-icons/bs';
import { keyframes } from '@emotion/react';
import { getApi } from '../lib/api';


const settings = {

  infinite: false,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 1,
  centerMode: false,
  centerPadding: window.innerWidth > 1500 ? window.innerWidth > 1650 ? window.innerWidth > 1750 ? window.innerWidth > 1850 ? window.innerWidth > 1950 ? window.innerWidth > 2050 ? '230px' : '220px' : '200' : '180px' : '160px' : '140' : window.innerWidth > 1400 ? '110px' : window.innerWidth > 1300 ? '100px' : window.innerWidth > 1200 ? '90px' : window.innerWidth > 1100 ? '80px' : window.innerWidth > 1000 ? '65px' : window.innerWidth > 900 ? '55px' : window.innerWidth > 800 ? '40px' : window.innerWidth > 700 ? '30px' : '120px',   // Adjusts the space around the centered item
  focusOnSelect: true,
  arrows: false,
  variableWidth: false,
  rtl: false,
};


const cdn = 'https://cdn.d.aiengines.ir/'

const patchRequest = (url, { arg: { edited_gender, edited_hijab, id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  api.post(url + (`?doc_id=${id}&edited_gender=${edited_gender || ''}&edited_hijab=${edited_hijab || ''}`), null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const flash = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.1; }
  100% { opacity: 1; }
`;
const FaceCard = ({ item, color, bts = false, onlyFrame = false, isTag = false, dataTag, setDataTag, mutate, labeling = false }) => {
  const toast = useToast()

  const { trigger, isLoading } = useSWRMutation(`/v2/analyze/edited_frame`, patchRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "برچسب با موفقیت ثبت شد  .",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      mutate()
    }
  })

  const [filters, setFilters] = useQueryParams({
    gender: withDefault(BooleanParam, false),
    hijab: withDefault(BooleanParam, false),
    findface: withDefault(BooleanParam, false),
    alavi: withDefault(BooleanParam, false),
    detect: withDefault(BooleanParam, false),
    resolution: withDefault(BooleanParam, false),
    shahrood: withDefault(BooleanParam, false),
    rokn: withDefault(BooleanParam, false)

  })

  const [tag, setTag] = useState("")

  const handleRes = ({ url }) => {
    window.open(url, '_blank')
  }

  const handleAddTag = ({ edited_gender, edited_hijab, id }) => {
    trigger({ edited_gender, edited_hijab, id })
  }

  return (
    <Card backgroundColor="white">
      <CardBody as={VStack} alignItems={'center'} p={1}>
        {onlyFrame
          ? <Grid
            templateAreas={`"main ""main "`}
            templateRows='repeat(1, 1fr)'
            templateColumns='repeat(1, 1fr)'
            gap={1}
            h={'300px'}
            w={'100%'}
          >
            <GridItem area={'main'} as={Stack} position={'relative'} h={'300px'} >
              <Image
                border={'1px'}
                borderColor={'gray'}
                w={'100%'}
                h={'100%'}
                src={getConfig()?.CDN_BASE_URL + item?.frame_url}
                borderRadius='md'
                overflow={'hidden'}
              />
              <Box position={'absolute'} w={'100%'} borderRadius={'md'} style={{ background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)` }} h={'60px'} bottom={0}></Box>

              <VStack position={'absolute'} bottom={'0'} p={2} w={'100%'} alignItems={'start'} justifyContent={'start'}>
                <Text color={'white'} fontSize={'xs'}>فریم {item?.track_id}</Text>
                <VStack w={'100%'} alignItems={'start'}>
                  {/* <Text color={'white'} fontSize={'xs'}>زمان:</Text> */}
                  <Text color={'white'} fontSize={'xs'} >{convertToPersianNumber(moment(item?.created_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
                </VStack>
                <HStack>
                  {filters.gender && <Text pr={'5px'} color={'white'}>{!filters.detect ? item?.gender_class : item?.gender || 'درصف برچسب'}</Text>}
                  {filters.hijab && <Text borderRight={'1px'} pr={'5px'} color={'white'}>{!filters.detect ? item?.hijab_class : item?.hijab || 'در صف برچسب'}</Text>}
                </HStack>
              </VStack>

            </GridItem>




            {/* <GridItem area={'alavi'} px={'20px'}>
        {(!filters?.detect && !!filters?.alavi) && <Stack
          height={'30px'} pt={'20px'} pb={'10px'}>
          <Text color={'black'} w={'100%'} textAlign={'start'} >مدل علوی:</Text>
        </Stack>}
        {(!filters?.detect && !!filters?.alavi) && <Stack className="slider-container" h="calc(100% - 30px)"  >
          {item?.identification_result ? <SliderComponent item={item} settings={settings} bts={bts} color={color || ''} /> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>}
        </Stack>}

      </GridItem> */}
            {/* <GridItem area={'find'} px={'20px'}>
        {(!filters?.detect && !!filters?.findface) && <Stack
          height={'30px'} pt={'20px'} pb={'10px'}>
          <Text color={'black'} w={'100%'} textAlign={'start'} >مدل پیدا کردن چهره:</Text>
        </Stack>}
        {(!filters?.detect && !!filters?.findface) && <Stack className="slider-container" h="calc(100% - 30px)" >
          {item?.identification_result ? <SliderF item={item} settings={settings} bts={bts} color={color || ''} /> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>}

        </Stack>}
      </GridItem> */}

          </Grid>
          : filters?.findface
            ? <Grid
              templateAreas={`"main main frame find find find find find alavi"
                            "main main rezo find find find find find alavi"
                            "shahrod shahrod shahrod shahrod2 shahrod2 shahrod2 shahrod3 shahrod3 shahrod3"`}
              templateRows='repeat(6, 1fr)'
              templateColumns='repeat(9, 1fr)'
              gap={1}
              h={'600px'}
              w={'100%'}
            >
              <GridItem area={'main'} as={Stack} position={'relative'} h={'300px'} >
                <Image
                  border={'1px'}
                  borderColor={'gray'}
                  w={'100%'}
                  h={'100%'}
                  src={getConfig()?.CDN_BASE_URL + item?.frame_url}
                  borderRadius='md'
                />
                <Box position={'absolute'} w={'100%'} borderRadius={'md'} style={{ background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)` }} h={'60px'} bottom={0}></Box>

                <VStack position={'absolute'} bottom={'0'} p={2} w={'100%'} alignItems={'start'} justifyContent={'start'}>
                  <Text color={'white'} fontSize={'xs'}>فریم {item?.track_id}</Text>
                  <VStack w={'100%'} alignItems={'start'}>
                    {/* <Text color={'white'} fontSize={'xs'}>زمان:</Text> */}
                    <Text color={'white'} fontSize={'xs'} >{convertToPersianNumber(moment(item?.created_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
                  </VStack>
                  <HStack>
                    {filters.gender && <Text pr={'5px'} color={'white'}>{!filters.detect ? item?.gender_class : item?.gender || 'در صف برچسب'}</Text>}
                    {filters.hijab && <Text borderRight={'1px'} pr={'5px'} color={'white'}>{!filters.detect ? item?.hijab_class : item?.hijab || 'در صف برچسب'}</Text>}
                  </HStack>
                </VStack>

              </GridItem>
              <GridItem as={Stack} position={'relative'} h={'148px'} area={'frame'}>
                <Image
                  border={'1px'}
                  borderColor={'gray'}
                  w={'100%'}
                  h={'100%'}
                  fit={'fill'}
                  src={`${getConfig()?.CDN_BASE_URL}${item?.face_url}`}
                  alt='Green double couch with wooden legs'
                  borderRadius='md'
                />
              </GridItem>
              {(filters.resolution && !filters.detect) && <GridItem as={Stack} position={'relative'} h={'148px'} area={'rezo'}>
                <Image
                  height={'100%'}
                  border={'1px'}
                  borderColor={'gray'}
                  w={'100%'}
                  fit={'fill'}
                  src={`${getConfig()?.CDN_BASE_URL}${item?.sr_face_url}`}
                  alt='Green double couch with wooden legs'
                  borderRadius='md'
                  cursor={'pointer'}
                  onClick={e => handleRes({ url: `${getConfig()?.CDN_BASE_URL}${item?.sr_face_url}` })}
                />
                <Box position={'absolute'} borderRadius={'md'} w={'100%'} style={{ background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)` }} h={'60px'} bottom={0}></Box>
                {(filters.resolution && !filters.detect) && <Text position={'absolute'} bottom={'0'} p={2} color={'white'} boxShadow={10} shadow={10} textShadow={10} fontSize={'xs'}>سوپر رزولوشن</Text>}
              </GridItem>}
              {/* <GridItem area={'find'} px={'20px'}>
                {(!filters?.detect && !!filters?.findface) && <Stack
                  height={'30px'} pt={'20px'} pb={'10px'}>
                  <Text color={'black'} w={'100%'} textAlign={'start'} >مدل پیدا کردن چهره:</Text>
                </Stack>}
                {(!filters?.detect && !!filters?.findface) && <Stack className="slider-container" h="calc(100% - 30px)" >
                  {item?.identification_result ? <SliderF item={item} settings={settings} bts={bts} color={color || ''} /> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>}

                </Stack>}
              </GridItem> */}
              {/* <GridItem area={'alavi'} px={'20px'}>
                {(!filters?.detect && !!filters?.alavi) && <Stack
                  height={'30px'} pt={'20px'} pb={'10px'}>
                  <Text color={'black'} w={'100%'} textAlign={'start'} >مدل علوی:</Text>
                </Stack>}
                {(!filters?.detect && !!filters?.alavi) && <Stack className="slider-container" h="calc(100% - 30px)"  >
                  {item?.identification_result ? <SliderComponent item={item} settings={settings} bts={bts} color={color || ''} /> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>}
                </Stack>}

              </GridItem> */}
              {/* <GridItem area={'shahrod'} px={'20px'}>
                {(!filters?.detect && !!filters?.shahrood) && <Stack
                  height={'30px'} pt={'20px'} pb={'10px'}>
                  <Text color={'black'} w={'100%'} textAlign={'start'} >مدل شاهرود:</Text>
                </Stack>}
                {(!filters?.detect && !!filters?.shahrood) && <Stack className="slider-container" h="calc(100% - 30px)" >
                  {item?.identification_result ? <SliderShahrood item={item} settings={settings} bts={bts} color={color || ''} /> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>}

                </Stack>}
              </GridItem> */}
              <GridItem area={'find'} px={'20px'}>
                {(!filters?.detect && !!filters?.rokn) && <Stack
                  height={'30px'} pt={'20px'} pb={'10px'}>
                  <Text color={'black'} w={'100%'} textAlign={'start'} >مدل رکن آبادی:</Text>
                </Stack>}
                {(!filters?.detect && !!filters?.rokn) && <Stack className="slider-container" h="calc(100% - 30px)" >
                  {item ? <SliderShahrood item={item} settings={settings} bts={bts} color={color || ''} /> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>}

                </Stack>}
              </GridItem>

            </Grid>
            : <Grid
              templateAreas={`"main main frame""main main rezo"`}
              templateRows='repeat(3, 1fr)'
              templateColumns='repeat(3, 1fr)'
              gap={1}
              h={'300px'}
              w={'100%'}
            >
              <GridItem area={'main'} as={Stack} position={'relative'} h={'300px'} >

                <Image
                  border={'1px'}
                  borderColor={'gray'}
                  w={'100%'}
                  h={'100%'}
                  src={getConfig()?.CDN_BASE_URL + item?.frame_url}
                  borderRadius='md'
                  overflow={'hidden'}
                />
                <Box position={'absolute'} w={'100%'} borderRadius={'md'} style={{ background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)` }} h={'60px'} bottom={0}></Box>

                <VStack position={'absolute'} top={'0'} p={2} w={'100%'} alignItems={'start'} justifyContent={'start'}>
                  <Text color={'white'} fontSize={'xs'}>فریم {item?.track_id}</Text>
                  <VStack w={'100%'} alignItems={'start'}>
                    {/* <Text color={'white'} fontSize={'xs'}>زمان:</Text> */}
                    <Text color={'white'} fontSize={'xs'} >{convertToPersianNumber(moment(item?.created_at).format('HH:mm:ss_jYYYY/jM/jD'))}</Text>
                  </VStack>
                </VStack>
                <VStack position={'absolute'} bottom={'0'} p={2} w={'100%'} alignItems={'start'} justifyContent={'start'}>

                </VStack>

              </GridItem>
              <GridItem as={Stack} position={'relative'} h={'148px'} area={'frame'} overflow={'hidden'}>
                <Zoom >
                  <Image
                    border={'1px'}
                    borderColor={'gray'}
                    w={'100%'}
                    h={'100%'}
                    fit={'cover'}
                    src={`${getConfig()?.CDN_BASE_URL}${item?.face_url}`}
                    alt='Green double couch with wooden legs'
                    borderRadius='md'
                  />
                </Zoom>
              </GridItem>
              {/* {(filters.resolution && !filters.detect) && <GridItem as={Stack} position={'relative'} h={'148px'} area={'rezo'}>
                <Image
                  height={'100%'}
                  border={'1px'}
                  borderColor={'gray'}
                  w={'100%'}
                  fit={'fill'}
                  src={`${getConfig()?.CDN_BASE_URL}${item?.sr_face_url}`}
                  alt='Green double couch with wooden legs'
                  borderRadius='md'
                  cursor={'pointer'}
                  onClick={e => handleRes({ url: `${getConfig()?.CDN_BASE_URL}${item?.sr_face_url}` })}
                />
                <Box position={'absolute'} borderRadius={'md'} w={'100%'} style={{ background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)` }} h={'60px'} bottom={0}></Box>
                {(filters.resolution && !filters.detect) && <Text position={'absolute'} bottom={'0'} p={2} color={'white'} boxShadow={10} shadow={10} textShadow={10} fontSize={'xs'}>سوپر رزولوشن</Text>}
              </GridItem>} */}
              {(filters.resolution && !filters.detect) && <GridItem as={Stack} position={'relative'} h={'148px'} area={'rezo'}>
                <Image
                  height={'100%'}
                  border={'1px'}
                  borderColor={'gray'}
                  w={'100%'}
                  fit={'fill'}
                  src={`${getConfig()?.CDN_BASE_URL}${item?.sr_face_url}`}
                  alt='Green double couch with wooden legs'
                  borderRadius='md'
                  cursor={'pointer'}
                  onClick={e => handleRes({ url: `${getConfig()?.CDN_BASE_URL}${item?.sr_face_url}` })}
                />
                <Box position={'absolute'} borderRadius={'md'} w={'100%'} style={{ background: `linear-gradient(180deg, rgba(30,31,30,0) 2%, rgba(38,38,38,0.8267682072829132) 86%, rgba(25,25,25,0.7987570028011204) 100%)` }} h={'60px'} bottom={0}></Box>
                {(filters.resolution && !filters.detect) && <Text position={'absolute'} bottom={'0'} p={2} color={'white'} boxShadow={10} shadow={10} textShadow={10} fontSize={'xs'}>سوپر رزولوشن</Text>}
              </GridItem>}




              {/* <GridItem area={'alavi'} px={'20px'}>
            {(!filters?.detect && !!filters?.alavi) && <Stack
              height={'30px'} pt={'20px'} pb={'10px'}>
              <Text color={'black'} w={'100%'} textAlign={'start'} >مدل علوی:</Text>
            </Stack>}
            {(!filters?.detect && !!filters?.alavi) && <Stack className="slider-container" h="calc(100% - 30px)"  >
              {item?.identification_result ? <SliderComponent item={item} settings={settings} bts={bts} color={color || ''} /> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>}
            </Stack>}

          </GridItem> */}
              {/* <GridItem area={'find'} px={'20px'}>
            {(!filters?.detect && !!filters?.findface) && <Stack
              height={'30px'} pt={'20px'} pb={'10px'}>
              <Text color={'black'} w={'100%'} textAlign={'start'} >مدل پیدا کردن چهره:</Text>
            </Stack>}
            {(!filters?.detect && !!filters?.findface) && <Stack className="slider-container" h="calc(100% - 30px)" >
              {item?.identification_result ? <SliderF item={item} settings={settings} bts={bts} color={color || ''} /> : <Stack h={'100%'} alignItems={'center'} justifyContent={'center'}><Text color={'black'} fontWeight={'bold'} fontSize={'xl'}>هویت موجود نیست</Text></Stack>}

            </Stack>}
          </GridItem> */}

            </Grid>}

      </CardBody>
      {
        labeling && <CardFooter as={VStack} alignItems={'start'} p={2}>
          <HStack w={'100%'} justifyContent={'space-between'} alignItems={'start'}>
            <VStack alignItems={'start'} w={'100%'} gap={0}>
              <VStack justifyContent={'space-between'} w={'100%'} gap={0} alignItems={'start'}>
                {item?.gender_class && <HStack w={'100%'} alignItems={'start'}>
                  <Text animation={
                    (item?.gender_class !== item?.gender2_class && item?.body_conf > item?.gender2_conf)
                      ? `${flash} 1s infinite`
                      : 'none'
                  } fontSize="sm" fontWeight="bold"
                    color={item?.gender_class !== item?.gender2_class ?
                      (item?.body_conf > item?.gender2_conf ? 'blue.500' : 'red.500') : 'gray.800'}>
                    {item?.gender_class} ({item?.body_conf?.toFixed(3)})
                  </Text>
                </HStack>}
                {item?.hijab_class && <>
                  <Divider orientation="vertical" />
                  <HStack w={'100%'} alignItems={'start'} textAlign={'start'} spacing={2}>
                    <Text animation={
                      (item?.hijab2_class == " " ? (item?.gender_class !== item?.gender2_class && item?.body_conf > item?.gender2_conf) : item?.hijab_class !== item?.hijab2_class && item?.body_conf > item?.hijab2_conf)
                        ? `${flash} 1s infinite`
                        : 'none'
                    } w={'max-content'} fontSize="sm" fontWeight="bold" color={item?.hijab2_class == " " ? item?.gender_class !== item?.gender2_class ?
                      (item?.body_conf > item?.gender2_conf ? 'blue.500' : 'red.500') : 'gray.800' : item?.hijab_class !== item?.hijab2_class ?
                      (item?.body_conf > item?.hijab2_conf ? 'blue.500' : 'red.500') : 'gray.800'}>
                      {item?.hijab_class}  ({item?.body_conf?.toFixed(3)})
                    </Text>
                  </HStack>
                </>}
              </VStack>

              {item?.gender2_class && (
                <VStack justifyContent={'space-between'} w={'100%'} gap={0} alignItems={'start'}>
                  {item?.gender2_class && <HStack w={'100%'} alignItems={'start'}>
                    <Text animation={
                      (item?.gender_class !== item?.gender2_class && item?.body_conf < item?.gender2_conf)
                        ? `${flash} 1s infinite`
                        : 'none'
                    } fontSize="sm" fontWeight="bold"
                      color={item?.gender_class !== item?.gender2_class ?
                        (item?.body_conf < item?.gender2_conf ? 'blue.500' : 'red.500') : 'gray.800'}>
                      {item?.gender2_class} ({item?.gender2_conf?.toFixed(3)})
                    </Text>
                  </HStack>}
                  {item?.hijab2_class != " " && <>
                    <Divider orientation="vertical" />
                    <HStack alignItems={'start'} w={'100%'} textAlign={'start'}>
                      <Text animation={
                        (!item?.hijab_class ? (item?.gender_class !== item?.gender2_class && item?.body_conf < item?.gender2_conf) : item?.hijab_class !== item?.hijab2_class && item?.body_conf < item?.hijab2_conf)
                          ? `${flash} 1s infinite`
                          : 'none'
                      } w={'max-content'} fontSize="sm" fontWeight="bold" color={!item?.hijab_class ? item?.gender_class !== item?.gender2_class ?
                        (item?.body_conf < item?.gender2_conf ? 'blue.500' : 'red.500') : 'gray.800' : item?.hijab_class !== item?.hijab2_class ?
                        (item?.body_conf < item?.hijab2_conf ? 'blue.500' : 'red.500') : 'gray.800'}>
                        {item?.hijab2_class}   ({item?.hijab2_conf?.toFixed(3)})
                      </Text>
                    </HStack>
                  </>}
                </VStack>
              )}

            </VStack>
            <VStack w={'100%'} alignItems={'start'}>
              <Text fontWeight={'bold'}>جنسیت:</Text>
              <RadioGroup as={VStack} value={item?.edited_gender} onChange={e => {
                handleAddTag({ edited_gender: e, id: item?.id })
              }}>
                <Radio value='مرد'>مرد</Radio>
                <Radio value='زن'>زن</Radio>
              </RadioGroup>
            </VStack>
            <VStack w={'100%'} alignItems={'start'}>
              <Text fontWeight={'bold'}>حجاب:</Text>
              <RadioGroup as={VStack} value={item?.edited_hijab} alignItems={'start'} onChange={e => {
                handleAddTag({ edited_hijab: e, id: item?.id })
              }}>
                <Radio value='حجاب ناقص'>حجاب ناقص</Radio>
                <Radio value='بی حجاب'>بی حجاب</Radio>
                <Radio value='با حجاب'>با حجاب</Radio>
              </RadioGroup>
            </VStack>
          </HStack>
        </CardFooter>
      }
    </Card>
  )
}

export default FaceCard
