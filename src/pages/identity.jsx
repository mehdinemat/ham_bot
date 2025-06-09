import { Button, Card, CardBody, CardFooter, CardHeader, Grid, GridItem, HStack, Heading, Image, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, SimpleGrid, Skeleton, Text, VStack, useDisclosure, useToast } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import CameraCard from '../components/card/camera-card'
import Pagination from '../components/Pagination'
import SubArchive from '../components/ui/sub-archive'
import { BooleanParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import MainLayout from '../components/ui/main-layout'
import FilterDrawer from '../components/FilterDrawer'
import Headerpages from '../components/Headerpages'
import { useForm } from 'react-hook-form'
import useSWRMutation from 'swr/mutation'
import uploadFile from '../components/lib/uploadFile'
import uploadIdentity from '../components/lib/uploadIdentity'
import { getApi } from '../components/lib/api'


const postRequest = (url, { arg }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.post(url, [arg], {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const Identity = () => {

  const toast = useToast()

  const [files, setFiles] = useState(null);

  const [linkAddress, setLinkAddress] = useState('')

  const [params, setParams] = useState('')
  const limitPage = 9
  const [windowSize, setWindowSize] = useState('')
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isOpenModalIdentity, onOpen: onOpenModalIdentity, onClose: onCloseModalIdentity } = useDisclosure()
  const { isOpen: isOpenModalLink, onOpen: onOpenModalLink, onClose: onCloseModalLink } = useDisclosure()
  const { register, setValue, getValues, handleSubmit, reset, watch } = useForm()

    const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    cam_id: withDefault(StringParam, ''),
    national_code: withDefault(StringParam, ''),
    date: withDefault(StringParam, ''),
    page: withDefault(StringParam, 1),
    unseen: withDefault(BooleanParam, false),
    deleted: withDefault(BooleanParam, false),
    confirmed: withDefault(BooleanParam, false),
    camera: withDefault(BooleanParam, false),
    contention: withDefault(BooleanParam, false),
    size: withDefault(StringParam, 6),
    option: withDefault(BooleanParam, 1),
    menu: withDefault(BooleanParam, true),
    show_police_camera: withDefault(BooleanParam, 0)
  })

  const { trigger: triggerPhoto, data: dataPhoto, error: errorPhoto, isMutating: isMutatingPhoto } = useSWRMutation(
    '/v2/analyze/vectorize_upload_image_to_vector',
    uploadIdentity, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد .",
        status: 'success',
        duration: 5000,
        isClosable: true,
      })
      onCloseModalIdentity()
    }
  }
  );

  const { trigger: triggerLink, data: dataLink, error: errorLink, isMutating: isMutatingLink } = useSWRMutation(
    '/v2/analyze/vectorize_upload_image_to_vector_local',
    postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد .",
        status: 'success',
        duration: 5000,
        isClosable: true,
      })
      onCloseModalLink()
    }
  }
  );

  const { data: dataArchive1, isLoading: isLoadingArchive, error: errorArchive, mutate: mutateArchive } = useSWR(`/v2/stream/archive_video?${new URLSearchParams(params)}`, null, { refreshInterval: 2000 })

  const { data: dataIdentity, isLoading: isLoadingIdentity, error: errorIdentity, mutate: mutateIdentity } = useSWR(`/v2/analyze/vectorize_documents?page=${filters?.page}`, null, { refreshInterval: 2000 })



  useEffect(() => {
    setParams({
      name: filters?.name,
      phone_number: filters?.phone_number,
      cam_id: filters?.cam_id,
      national_code: filters?.national_code,
      date: filters?.date,
      page: filters?.page,
      unseen: filters?.unseen,
      deleted: filters?.deleted,
      confirmed: filters?.confirmed,
      camera: filters?.camera,
      contention: filters?.contention,
      size: filters?.size || 6,
      show_police_camera: filters?.show_police_camera
    })
  }, [filters])

  useEffect(() => {
    setWindowSize(window.innerWidth)
  }, [])



  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };


  const handleSubmit2 = async (e) => {

    if (!files || files.length === 0) {
      return toast({
        title: 'خطا.',
        description: "هیچ فایلی انتخاب نشده.",
        status: 'warning',
        duration: 5000,
        isClosable: true,
      });
    }

    try {
      await triggerPhoto({ files });
    } catch (err) {
      // console.error('Upload error:', err);
    }
  };

  const handleSendLinkAddress = () => {
    triggerLink({ local_folder: linkAddress })
  }

  return (
    <MainLayout>
      <HStack w={'100%'} className='taggedBg' backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} >

        <FilterDrawer isOpen={isOpen} onClose={onClose} title={'اضافه کردن هویت'} sidebar={<SubArchive />} />

        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'} minH={'100vh'}>
          <VStack h={'100%'} justifyContent={'space-between'} w={'100%'}>
            <Headerpages filterButton={onOpen} title={'اضافه کردن هویت'} mutate={mutateArchive} identity={true} isOpen={isOpenModalIdentity} onOpen={onOpenModalIdentity} onClose={onCloseModalIdentity} isOpenLink={isOpenModalLink} onOpenLink={onOpenModalLink} onCloseLink={onCloseModalLink} />

            <Grid templateColumns='repeat(5, 1fr)' gap={6} height={'100%'} w={'100%'} >
              {
                dataIdentity?.items?.map((item) => (
                  <GridItem w='100%' h='10'  height={'400px'}>
                    <Card>
                      <CardHeader>
                        <Heading size='md'>{item?.bucket_name}</Heading>
                      </CardHeader>
                      <CardBody>
                        <Text>{item?.bank_name}</Text>
                      </CardBody>
                      <CardFooter>
                        <Image src={item?.url_path} h={'200px'} w={'100%'} objectFit={'contain'}/>
                      </CardFooter>
                    </Card>
                  </GridItem>
                ))
              }
            </Grid>
          </VStack>
          <Button>بعدی</Button>
          <Pagination currentPage={parseInt(filters?.page)}
            totalPages={(dataArchive1?.total_counts) / 6}
            onPageChange={handlePageChange}
            limitPage={6}
          />
        </VStack>
      </HStack>


      <Modal isOpen={isOpenModalIdentity} onClose={onCloseModalIdentity}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmit(handleSubmit2)}>
          <ModalHeader>افزودن هویت</ModalHeader>
          <ModalCloseButton />
          <ModalBody as={VStack} Fgap={'10px'}>
            <VStack w={'100%'} alignItems={'start'}>
              <Text fontWeight={'bold'}>انتخاب فایل:</Text>
              <input type='file' multiple onChange={(e) => setFiles(Array.from(e.target.files))} />
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant='ghost' mr={3} onClick={onCloseModalIdentity}>
              بستن
            </Button>
            <Button colorScheme='blue' type='submit' isLoading={isMutatingPhoto}>آپلود</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenModalLink} onClose={onCloseModalLink}>
        <ModalOverlay />
        <ModalContent >
          <ModalHeader>افزودن هویت</ModalHeader>
          <ModalCloseButton />
          <ModalBody as={VStack} Fgap={'10px'}>
            <VStack w={'100%'} alignItems={'start'}>
              <Text fontWeight={'bold'}>آدرس فایل:</Text>
              <Input onChange={e => setLinkAddress(e.target.value)} value={linkAddress} />
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant='ghost' mr={3} onClick={onCloseModalLink}>
              بستن
            </Button>
            <Button colorScheme='blue' onClick={handleSendLinkAddress} isLoading={isMutatingLink}>ارسال</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

    </MainLayout>


  )
}

export default Identity
