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

const patchRequest = (url, { arg: { id, tag } }) => {
  axios.patch(BASE_URL + url + (`?frame_id=${id}&labeled=${tag}`), null, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}


const FaceCard = ({ item, color, bts = false, onlyFrame = false, isTag = false, dataTag, setDataTag }) => {
  const toast = useToast()

  const { trigger, isLoading } = useSWRMutation(`/camera_backend/v2/analyze/adited_frame`, patchRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "برچسب با موفقیت ثبت شد  .",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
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

  const handleAddTag = (id, tag) => {
    trigger({ id, tag })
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
      {isTag && <CardFooter as={VStack} alignItems={'start'} p={2}>
        <Text fontWeight={'bold'}>برچسب:</Text>
        <RadioGroup w={'100%'} as={HStack} justifyContent={'start'} alignItems={'start'} onChange={e => setDataTag(dataTag?.map((val) => (val?.id == item?.id ? { ...val, label: (e == 'زن|بیحجاب' ? 'بیحجاب' : e == 'زن|حجاب-ناقص' ? 'حجاب_ناقص' : e == 'زن|باحجاب' ? 'باحجاب' : e == "مرد|" && 'مرد') } : val)))} value={`${dataTag?.find((it) => (it.id == item?.id)).label == 'بیحجاب' ? "زن|بیحجاب" : dataTag?.find((it) => (it.id == item?.id)).label == 'حجاب_ناقص' ? 'زن|حجاب-ناقص' : dataTag?.find((it) => (it.id == item?.id)).label == 'باحجاب' ? 'زن|باحجاب' : dataTag?.find((it) => (it.id == item?.id)).label == 'مرد' && 'مرد|'}`}>
          <Grid templateColumns='repeat(2, 1fr)' w={'100%'} >
            <Radio as={GridItem} w={'100%'} size={'sm'} value="زن|بیحجاب" >زن-بی حجاب</Radio>
            <Radio as={GridItem} w={'100%'} size={'sm'} value="زن|حجاب-ناقص" >زن-ناقص حجاب</Radio>
            <Radio as={GridItem} w={'100%'} size={'sm'} value="زن|باحجاب">زن-حجاب</Radio>
            <Radio as={GridItem} w={'100%'} size={'sm'} value="مرد|">مرد</Radio>
            <Radio as={GridItem} w={'100%'} size={'sm'}>نامعلوم</Radio>
          </Grid>
        </RadioGroup>
        {/* <HStack justifyContent={'end'} w={'100%'}>
          <Button onClick={e => handleAddTag(item?.id, tag)}>ارسال</Button>
        </HStack> */}
      </CardFooter>}
    </Card>
  )
}

export default FaceCard
