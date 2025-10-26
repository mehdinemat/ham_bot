// components/DetectionSlider.tsx

import {
  Box,
  HStack,
  Image,
  Center,
  Grid,
  VStack,
  Text,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  CloseButton,
  Tooltip
} from '@chakra-ui/react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { getConfig } from '../config';
import { IoEye } from 'react-icons/io5';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import { useState } from 'react';
import convertToPersianNumber from './lib/convertPersianNumber';

export default function DetectionSlider({ data, onOpenCoordinate, setClickedPosition }) {

  const [currentSlide, setCurrentSlide] = useState(1); // 👈 Add this

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    afterChange: (index) => setCurrentSlide(index + 1), // 👈 Track slide index

  };


  const { isOpen: isOpenImage, onClose: onCloseImage, onOpen: onOpenImage } = useDisclosure()
  const { isOpen: isOpenImageSm, onClose: onCloseImageSm, onOpen: onOpenImageSm } = useDisclosure()

  const [imageSelected, setImageSelected] = useState('')

  const handleCoordinateClick = (lat, lng) => {
    setClickedPosition({ lat: lat, lng: lng })
    onOpenCoordinate()
  }

  return (
    <Center pb={4} w="100%">
      <Box maxW="100%" w="100%" dir="ltr">
        <Slider {...settings}>
          {data.map((item, index) => (
            <Box key={index} px={2} dir="ltr">
              <Grid
                templateColumns="repeat(1, 1fr)"
                gap={0}
                w="100%"
                alignItems="start"
              >
                <HStack w="100%" alignItems="end" gap={0}>
                  <VStack w="100%" alignItems="end" border={'1px'} borderColor={'gray.200'} padding={'2px'} borderLeftRadius={'5px'}>
                    <Text
                      w="80px"
                      fontSize="xs"
                      fontWeight="bold"
                      textAlign="end"
                    >
                      شناسه ترک
                    </Text>
                    <Text fontSize="xs" mr={'10px'}>{item?._source?.track_id}</Text>
                  </VStack>
                  <VStack w="100%" alignItems="end" border={'1px'} borderColor={'gray.200'} padding={'2px'}>
                    <Text
                      w="100px"
                      fontSize="xs"
                      fontWeight="bold"
                      textAlign="end"
                    >
                      شناسه یکتایی
                    </Text>
                    <Text fontSize="xs" mr={'10px'}>{item?._source?.temp_unique_id?.toString()?.slice(0, 15)}</Text>
                  </VStack>
                  <VStack w="100%" alignItems="end" border={'1px'} borderColor={'gray.200'} padding={'2px'} borderRightRadius={'5px'}>
                    <Text
                      w="100px"
                      fontSize="xs"
                      fontWeight="bold"
                      textAlign="end"
                    >
                      تاریخ و ساعت
                    </Text>
                    <Text fontSize="xs" mr={'10px'}>
                      {new Date(item?._source?.created_at).toLocaleString('fa-IR')}
                    </Text>
                  </VStack>
                </HStack>

                <HStack w="100%" alignItems="end" gap={0} mt={'10px'}>

                  <VStack w="100%" alignItems="end" border={'1px'} borderColor={'gray.200'} padding={'2px'} borderLeftRadius={'5px'}>
                    <Text
                      w="70px"
                      fontSize="xs"
                      fontWeight="bold"
                      textAlign="end"
                    >
                      نوع دوربین
                    </Text>
                    <Text fontSize="xs" mr={'10px'}>{item?.camera_info?.kind == '0' ? 'ثابت' : 'مردمی'}</Text>
                  </VStack>
                  <VStack w="100%" alignItems="end" border={'1px'} borderColor={'gray.200'} padding={'2px'} height={'100%'}>
                    <Text
                      w="70px"
                      fontSize="xs"
                      fontWeight="bold"
                      textAlign="end"
                    >
                      نام دوربین
                    </Text>
                    <HStack gap={0}>
                      <Tooltip label={item?.stream_name}>
                        <Text fontSize="xs" mr={'10px'}>{item?.stream_name?.slice(0, 20) || item?._source?.video_id}</Text>
                      </Tooltip>
                    </HStack>
                  </VStack>
                  <VStack w="100%" alignItems="end" border={'1px'} borderColor={'gray.200'} padding={'2px'} borderRightRadius={'5px'}>
                    <HStack gap={0}>

                      {item?.camera_info?.lat && <IconButton
                        icon={<IoEye />}
                        size="xs"
                        variant="ghost"
                        height={'5px'}
                        width={'5px'}
                        aria-label="View Location"
                        onClick={e => handleCoordinateClick(item?.camera_info?.lat, item?.camera_info?.lng)}
                      />}
                      <Text
                        w="70px"
                        fontSize="xs"
                        fontWeight="bold"
                        textAlign="end"
                      >
                        اعتبار
                      </Text>
                    </HStack>
                    <HStack fontSize="xs" mr={'10px'}>
                      <Text>{item?._source?.best_match?.conf?.toFixed(3)}</Text>
                      {/* 
                      <Text>{item?.camera_info?.lat},</Text>
                      <Text>{item?.camera_info?.lng}</Text> */}

                    </HStack>
                  </VStack>
                </HStack>

              </Grid>

              <HStack justify="center" spacing={4} mt={4}>
                <Image
                  src={item?._source?.frame_url.startsWith("http") ? item?._source?.frame_url : getConfig()?.CDN_BASE_URL + item?._source?.frame_url}
                  alt="Frame"
                  boxSize="150px"
                  objectFit="cover"
                  borderRadius="md"
                  onClick={e => {
                    setImageSelected(item?._source?.frame_url.startsWith("http") ? item?._source?.frame_url : getConfig()?.CDN_BASE_URL + item?._source?.frame_url)
                    onOpenImage()
                  }}
                  cursor={'pointer'}
                />
                <Image
                  src={item?._source?.face_url?.startsWith("http") ? item?._source?.face_url : getConfig()?.CDN_BASE_URL + item?._source?.face_url}
                  alt="Face"
                  boxSize="70px"
                  objectFit="cover"
                  borderRadius="md"
                  onClick={e => {
                    setImageSelected(item?._source?.face_url?.startsWith("http") ? item?._source?.face_url : getConfig()?.CDN_BASE_URL + item?._source?.face_url)
                    onOpenImageSm()
                  }
                  }
                  cursor={'pointer'}
                />
              </HStack>
            </Box>
          ))}
        </Slider>
        <VStack>
          <HStack>
            <Text fontSize={'sm'}>{convertToPersianNumber(data?.length || 1)}</Text>
            <Text fontSize={'sm'}>از</Text>
            <Text fontSize={'sm'} border={'1px'} w={'40px'} borderColor={'gray'} borderRadius={'5px'}>{convertToPersianNumber(currentSlide)}</Text>
            <Text fontSize={'sm'}>فریم</Text>
          </HStack>
        </VStack>
      </Box>

      <Modal isOpen={isOpenImage} onClose={onCloseImage} size={'4xl'}>
        <ModalOverlay />
        <ModalContent bg="transparent" boxShadow="none" borderRadius="0" overflow="hidden">
          <ModalBody>
            <Box border={'4px'} borderColor={'white'} w={'max-content'}>

              <Image
                src={imageSelected}
                maxW="600px"
                maxH="600px"
                objectFit="contain"
              />
            </Box>
          </ModalBody>

        </ModalContent>
      </Modal>
      <Modal isOpen={isOpenImageSm} onClose={onCloseImageSm}>
        <ModalOverlay />
        <ModalContent bg="transparent" boxShadow="none" borderRadius="0" overflow="hidden">
          <ModalBody>
            <Box border={'4px'} borderColor={'white'} w={'max-content'}>
              <Image src={imageSelected} />
            </Box>
          </ModalBody>

        </ModalContent>
      </Modal>

    </Center>
  );
}
