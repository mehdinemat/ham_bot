import React, { useCallback, useState } from 'react';
import MainLayout from '../../components/ui/main-layout';
import { Box, Card, CardBody, CardFooter, CardHeader, Divider, Grid, GridItem, HStack, IconButton, Image, Modal, ModalBody, ModalCloseButton, ModalContent, ModalHeader, ModalOverlay, Text, VStack } from '@chakra-ui/react';
import { BooleanParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import LoadingDots from '../../components/utils/LoadingDots'
import Zoom from 'react-medium-image-zoom'
import Player from '../../components/players'
import useSWR from 'swr';
import moment from 'jalali-moment';
import convertToPersianNumber from '../../components/lib/convertPersianNumber';
import _ from 'lodash';
import { IoPerson, IoTime } from 'react-icons/io5';
import ScoreCircles from '../../components/scoreCircle'

const Main = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState('');
  const [isImageLoaded, setIsImageLoaded] = useState(false); // Track image loading state

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true)
  });
  const { data: dataStream, isLoading: isLoadingStream } = useSWR(`/v2/stream/live`, null, { refreshInterval: 1000 })

  const { data: dataCameraStream, isLoading, mutate } = useSWR('/v2/stream/?is_streaming=true')

  const { data: dataCamera, mutate: mutateStream } = useSWR(`/v2/stream/${localStorage.getItem("live_stream")}`)


  const handleImageClick = (src) => {
    setImageSrc(src);
    setIsModalOpen(true);
    setIsImageLoaded(false); // Reset loading state for new image
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleImageLoad = () => {
    setIsImageLoaded(true); // Set to true once the image has loaded
  };

  return (
    <MainLayout>
      <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'}>
        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <Grid templateColumns='repeat(7, 1fr)'  w={'100%'}>
            <GridItem colSpan={2} w={'100%'}>
              <Card
                h={'calc( 100vh - 50px )'}
                overflow='hidden'
                variant='outline'
              >
                <CardHeader>
                  <HStack w={'100%'} alignItems={'start'} justifyContent={'space-between'}>
                    <Text fontWeight={'bold'}>تصاویر شناسایی شده</Text>
                    <LoadingDots />
                  </HStack>
                </CardHeader>
                <CardBody w={'100%'}>
                  <VStack w={'100%'} alignItems={'start'} justifyContent={'start'}>
                    <VStack w={'100%'} h={'calc( 100vh - 150px )'} overflowY={'auto'}>
                      {
                        dataStream?.map((item) => (
                          <Grid w={'100%'} justifyContent={'space-between'} templateColumns='repeat(3, 1fr)' borderBottom={'1px'} borderColor={'gray.200'} padding={'5px'}>
                            <GridItem colSpan={3}>
                              <HStack mb={'10px'}>
                                <Text fontWeight={'bold'} w={'100px'} textAlign={'start'}>شناسه:</Text>
                                <Text fontWeight={'bold'}>{item?._source?.best_match?.identity_id}</Text>
                              </HStack>
                            </GridItem>
                            <GridItem colSpan={3} display={'flex'} alignItems={'center'}>
                              <HStack>
                                <Image
                                  borderRadius={'5px'}
                                  cursor={'pointer'}
                                  src={'https://cdn.d.aiengines.ir/' + item?._source?.face_url}
                                  w={'100px'} h={'100px'}
                                  onClick={() => handleImageClick('https://cdn.d.aiengines.ir/' + item?._source?.body_url)}
                                // onLoad={handleImageLoad} 
                                // opacity={isImageLoaded ? 1 : 0} 
                                // transition="opacity 0.4s ease-in-out" 
                                />
                                <Zoom>
                                  <Image
                                    borderRadius={'5px'}
                                    cursor={'pointer'}
                                    src={item?._source?.best_match?.url}
                                    w={'100px'} h={'100px'}
                                  // onClick={() => handleImageClick('http://media.istockphoto.com/id/1335941248/photo/shot-of-a-handsome-young-man-standing-against-a-grey-background.jpg?s=1024x1024&w=is&k=20&c=82oh6AmEb8LFipL3cE0gZwu4t45sT5G3386m82MHz6k=')}
                                  // onLoad={handleImageLoad} 
                                  // opacity={isImageLoaded ? 1 : 0} 
                                  // transition="opacity 0.2s ease-in-out" 
                                  />
                                </Zoom>
                              </HStack>
                            </GridItem>
                            <GridItem colSpan={3} as={VStack} w={'100%'} h={'100%'} alignItems={'start'} justifyContent={'start'}>
                              <HStack mx={2} mt={'10px'}>
                                <IoPerson />
                                <Text fontSize={'sm'} fontWeight={'bold'}>{item?._source?.gender_class}</Text>
                                {item?._source?.hijab_class && <Divider orientation='vertical'/>}
                                <Text fontSize={'sm'}>{item?._source?.hijab_class}</Text>
                              </HStack>
                              <HStack pl={'10px'} pr={'7px'}  w={'100%'} justifyContent={'space-between'} >
                                <HStack w={'100%'}>
                                <IoTime color='gray'/>
                                <Text fontSize={'sm'}>{convertToPersianNumber(moment(item?._source?.created_at).format('HH:mm:ss'))}</Text>
                                </HStack>
                              <ScoreCircles score={item?._source?.best_match?.conf * 100 }/>
                              </HStack>
                              {/* <WebSocketClient /> */}
                            </GridItem>
                          </Grid>

                        ))
                      }
                    </VStack>
                  </VStack>
                </CardBody>
              </Card>
            </GridItem>
            <GridItem w={'100%'} colSpan={5}>
              <Card
                h={'calc( 100vh - 50px )'}
                direction={{ base: 'column', sm: 'row' }}
                overflow='scroll'
                variant='outline'
              >
                <CardHeader>

                </CardHeader>
                <CardBody>
                  <HStack w={'100%'} alignItems={'start'} justifyContent={'start'} mb={'40px'}>
                    <Text fontWeight={'bold'}>ویدئو آنلاین</Text>
                  </HStack>

                  {console.log(dataCameraStream?.[0].hls_url)}
                  <Box w={'95%'} height={'200px'}>
                    {/* <Player src={`${dataCameraStream?.[0].hls_url}.m3u8`} /> */}
                    <Player src={`https://srhls.aiengines.ir/live/test.m3u8`} />
                  </Box>
                </CardBody>
              </Card>
            </GridItem>

          </Grid>
        </VStack>
      </HStack>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        isCentered
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <Text>تصویر کامل</Text>
          </ModalHeader>
          <ModalBody padding={4}>
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              overflow="hidden"
              transition="transform 0.3s ease-in-out"
            >
              <Image
                src={imageSrc}
                alt="Fullscreen"
                maxWidth="100%"
                maxHeight="100%"
                objectFit="contain"

              />
            </Box>
          </ModalBody>
        </ModalContent>
      </Modal>

    </MainLayout>
  );
}

export default Main;
