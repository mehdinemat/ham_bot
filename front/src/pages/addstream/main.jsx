import React, { useCallback, useEffect, useMemo, useState } from 'react';
import MainLayout from '../../components/ui/main-layout';
import { Box, Button, Card, CardBody, CardFooter, CardHeader, Checkbox, Grid, GridItem, HStack, IconButton, Image, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalHeader, ModalOverlay, Radio, RadioGroup, Select, Text, Textarea, Tooltip, useToast, VStack } from '@chakra-ui/react';
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';

import useSWR from 'swr';
import {
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer, useDisclosure,
  ModalFooter,
} from '@chakra-ui/react'
import { IoAdd, IoPencil, IoTrash } from 'react-icons/io5';
import { useForm } from 'react-hook-form';
import useMutation from 'swr/mutation'
import Iran from '../../../public/Iran.json'
import _ from 'lodash';
import { getApi } from '../../components/lib/api';
import axios from 'axios';
import Pagination from '../../components/Pagination2';
import MapWithAccordion from '../../components/ui/MapWithAccordion'
import { PiMicrosoftExcelLogoDuotone } from "react-icons/pi";
import { RiResetLeftFill } from "react-icons/ri";
import useSWRMutation from 'swr/mutation';
import { AiOutlineDelete } from 'react-icons/ai';
import { BiReset } from "react-icons/bi";

const deviceType = [
  {
    name: 'CPU', label: 'cpu',
  },
  {
    name: 'GPU0', label: 'G0',
  },
  {
    name: 'GPU1', label: 'G1',
  }, {
    name: 'GPU2', label: 'G2',
  }]


const postRequest = (url, { arg }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.post(url, arg, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const deleteRequest = (url, { arg }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.delete(url + arg, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const deleteRequestQuery = (url, { arg: { stream_type, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.delete(url + `?stream_type=${stream_type}`, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
}

const updateRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely


  return api.put(url + id, data, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
  // return axios.put(baseUrl + url + arg)
}
const updatePostRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely


  return api.post(url, data, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  })
  // return axios.put(baseUrl + url + arg)
}


const Main = () => {

  const toast = useToast()

  const { isOpen: isOpenDelete, onOpen: onOpenDelete, onClose: onCloseDelete } = useDisclosure()

  const { isOpen: isOpenDeleteGpu, onOpen: onOpenDeleteGpu, onClose: onCloseDeleteGpu } = useDisclosure()

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState('');
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [edit, setEdit] = useState('')
  const [deleteItem, setDeleteItem] = useState('')
  const [clickedPosition, setClickedPosition] = useState({ lat: 35.6892, lng: 51.3890 });

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    province: withDefault(StringParam, 'مرکزی'),
    page: withDefault(NumberParam, 1)
  });

  const IranList = useMemo(() => _.groupBy(Iran, 'province'), [Iran])

  const { isOpen, onOpen, onClose } = useDisclosure()
  const { isOpen: isOpenStreet, onOpen: onOpenStreet, onClose: onCloseStreet } = useDisclosure()
  const { isOpen: isOpenTags, onOpen: onOpenTags, onClose: onCloseTags } = useDisclosure()
  const { isOpen: isOpenExcel, onOpen: onOpenExcel, onClose: onCloseExcel } = useDisclosure()

  const [file, setFile] = useState(null);
  const [deleteDevice, setDeleteDevice] = useState('GPU')

  const { register, setValue, getValues, handleSubmit, reset, watch } = useForm()
  const { register: registerStreet, setValue: setValueStreet, getValues: getValuesStreet, handleSubmit: handleSubmitStreet, reset: resetStreet, watch: watchStreet } = useForm()
  const { register: registerTags, setValue: setValueTags, getValues: getValuesTags, handleSubmit: handleSubmitTags, reset: resetTags, watch: watchTags } = useForm()

  const { data: dataCamera, isLoading, mutate } = useSWR(`/v2/stream/?is_streaming=1,0&kind=0,1&page=${filters?.page}&limit=10&online=0,1`)

  const { data: dataGroup, isLoading: isLoadingGroup, mutate: mutateGroup } = useSWR(`/v2/stream/camera_groups?group_type=sabet`)
  const { data: dataTags, isLoading: isLoadingTags, mutate: mutateTags } = useSWR(`/v2/stream/tags`)
  const { data: dataStreet, isLoading: isLoadingStreet, mutate: mutateStreet } = useSWR(`/v2/stream/streets`)
  const { trigger: triggerDeleteCamera, isLoading: isLoadingDeleteCamera } = useMutation('/v2/stream/', deleteRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "دوربین با موفقیت حذف شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onCloseDelete()
      mutate()
    }
  })
  const { trigger: triggerTagsUpdate, isLoading: isLoadingTagsUpdate } = useMutation('/v2/stream/tags', updatePostRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      mutateTags()
      onCloseTags()
    }
  })
  const { trigger: triggerStreetUpdate, isLoading: isLoadingStreetUpdate } = useMutation('/v2/stream/streets', updatePostRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      mutateStreet()
      onCloseStreet()
    }
  })
  const { trigger: triggerCameraUpdate, isLoading: isLoadingUpdate } = useMutation('/v2/stream/', updateRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "دوربین با موفقیت ویرایش شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      mutate()
      onClose()
    }
  })

  const { trigger: cameraTrigger, isMutating: isCameraMutating, isLoading: isCameraLoading } = useMutation(`/v2/stream/`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "دوربین با موفقیت اضافه شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      mutate()
      onClose()
    }
  })

  const { trigger: triggerRefresh, isMutating } = useSWRMutation(`/v2/stream/refresh-streams`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }
  })
  const { trigger: triggerReset, isMutating: isMutatingReset } = useSWRMutation(`/v2/stream/reset_streams?stream_list_empty=false`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }
  })

  const { trigger: triggerDelete, isMutating: isMutatingDelete } = useSWRMutation(`/v2/stream/streams`, deleteRequestQuery, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onCloseDeleteGpu()
    }
  })

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUploadExcel = async () => {
    if (!file) return alert("لطفاً فایل انتخاب کنید");
    const api = getApi()
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/v2/stream/file", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Upload success:", res.data);
      onCloseExcel();
    } catch (err) {
      console.error("Upload error:", err);
    }
  };



  const handleAddCamera = (e) => {
    cameraTrigger({ ...e, lat: clickedPosition.lat.toFixed(5), lng: clickedPosition.lng.toFixed(5) })
  }

  const handleEditRequest = (e) => {
    triggerCameraUpdate({ ...e, id: edit?.id, lat: clickedPosition.lat.toFixed(5), lng: clickedPosition.lng.toFixed(5) })
  }

  const handleRemoveCamera = (id) => {
    onOpenDelete()
    setDeleteItem(id)
  }
  const handleDeleteClick = () => {
    triggerDeleteCamera(deleteItem)
  }
  useEffect(() => {
    if (!isOpenDelete) {
      setDeleteItem('')
    }
  }, [isOpenDelete])

  const handleEditCamera = (item) => {
    setEdit(item)
    setValue('stream_url', item?.stream_url)
    setValue('city', item?.city)
    setValue('province', item?.province)
    setValue('quality', item?.quality)
    setValue('kind', item?.kind)
    setValue('name_1', item?.name_1)
    setValue('name_2', item?.name_2)
    setValue('device_type', item?.device_type)
    if (item?.lat && item?.lng) {
      setClickedPosition({ lat: item?.lat, lng: item?.lng })
    } else {
      setClickedPosition({ lat: 35.6892, lng: 51.3890 })
    }
    onOpen()
  }

  useEffect(() => {
    if (!isOpen) {
      reset()
      setEdit('')
    }
  }, [isOpen])

  useEffect(() => {
    setFilters({ province: watch('province') })
    setValue('city', IranList?.[watch('province')]?.[0]?.city)
  }, [watch('province')])

  const handlePageChange = (e) => {
    setFilters({ page: e })
  }

  const handleClickRefresh = () => {
    triggerRefresh()
  }
  const handleClickReset = () => {
    triggerReset()
  }
  const handleClickDelete = () => {
    onOpenDeleteGpu()
  }
  const submitDeleteDevice = () => {
    triggerDelete({ stream_type: deleteDevice })
  }

  const sendTagsForm = (e) => {
    triggerTagsUpdate(e)
  }
  const sendStreetForm = (e) => {
    triggerStreetUpdate(e)
  }


  return (
    <MainLayout>
      <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'}>
        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'}>
          <HStack w={'100%'} justifyContent={'end'} >
            <Button rightIcon={<PiMicrosoftExcelLogoDuotone />} as="a" backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} href="/sample_streams.csv"
              download>فایل نمونه</Button>
            <Button rightIcon={<PiMicrosoftExcelLogoDuotone />} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} onClick={e => onOpenExcel()}>آپلود اکسل</Button>
            <Button rightIcon={<IoAdd />} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} onClick={onOpen}>افزودن دروبین</Button>
            <Tooltip label='ریست hls'>
              <IconButton icon={<BiReset color='white' />} backgroundColor={'#0F172A'} onClick={e => handleClickReset()} />
            </Tooltip>
            <Tooltip label='رفرش'>
              <IconButton icon={<RiResetLeftFill color='white' />} backgroundColor={'#0F172A'} onClick={e => handleClickRefresh()} />
            </Tooltip>
            <IconButton icon={<AiOutlineDelete color='white' />} backgroundColor={'#0F172A'} onClick={e => handleClickDelete()} />
          </HStack>
          <Card w={'100%'}>
            <TableContainer w={'100%'}>
              <Table variant='simple'>
                <Thead>
                  <Tr>
                    <Th>ردیف</Th>
                    <Th w={'100px'} whiteSpace={'normal'}>URL</Th>
                    <Th w={'100px'} whiteSpace={'normal'}>آدرس hls</Th>
                    <Th >آدرس</Th>
                    <Th >کیفیت</Th>
                    <Th >فعال</Th>
                    <Th ></Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {
                    dataCamera?.data?.map((item, index) => (
                      <Tr>
                        <Td>{((filters?.page - 1) * 10) + (index + 1)}</Td>
                        <Td w={'200px'} whiteSpace={'normal'} wordBreak="break-all" >{item?.stream_url}</Td>
                        <Td w={'200px'} whiteSpace={'normal'} wordBreak="break-all" >{item?.hls_url}</Td>
                        <Td>{item?.province} {item?.city} {item?.name_1} {item?.name_2}</Td>
                        <Td></Td>
                        <Td>
                          <Checkbox isChecked={item?.status} onChange={e => {
                            if (e.target.checked) {
                              triggerCameraUpdate({ status: true, id: item?.id })
                            } else {
                              triggerCameraUpdate({ status: false, id: item?.id })
                            }
                          }}></Checkbox>
                        </Td>
                        <Td >
                          <HStack>
                            <IconButton icon={<IoPencil />} onClick={e => handleEditCamera(item)} />
                            <IconButton icon={<IoTrash />} colorScheme='red' onClick={e => handleRemoveCamera(item?.id)} />
                          </HStack>
                        </Td>
                      </Tr>
                    ))
                  }
                </Tbody>
              </Table>
            </TableContainer>
          </Card>
          <Pagination 
            currentPage={parseInt(filters?.page)}
            totalPages={Math.ceil(dataCamera?.total / 10)}
            onPageChange={handlePageChange}
            totalCount={dataCamera?.total}
          />
        </VStack>
      </HStack>


      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmit(edit ? handleEditRequest : handleAddCamera)}>
          <ModalHeader>
            {
              edit
                ? <Text>ویرایش دوربین</Text>
                :
                <Text>افزودن دوربین</Text>
            }
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody >

            <VStack w={'100%'} alignItems={'start'} >
              <HStack w='full'>
                <Text fontWeight={'bold'} w={'100px'}>URL:</Text>
                <Textarea  {...register('stream_url')} isDisabled={edit} />
              </HStack>
              <HStack w={'full'}>
                <Text fontWeight={'bold'} w={'100px'}>استان:</Text>
                <Select  {...register('province')} >
                  {
                    Object.keys(IranList)?.map((item) => (
                      <option value={item}>{item}</option>
                    ))
                  }
                </Select>
              </HStack>

              <HStack w={'full'}>
                <Text fontWeight={'bold'} w={'100px'}>شهر:</Text>
                {
                  <Select  {...register('city')} >
                    {
                      IranList?.[filters?.province]?.map((item) => (
                        <option value={item?.city}>{item?.city}</option>
                      ))
                    }
                  </Select>
                }
              </HStack>
              <HStack w={'full'}>
                <Text fontWeight={'bold'} w={'100px'}>خیابان:</Text>
                <Select  {...register('name_1')} >
                  <option value={''} >انتخاب خیابان</option>
                  {
                    dataStreet?.streets?.map((item) => (
                      <option value={item.id} >{item.label}</option>
                    ))
                  }
                </Select>
                <IconButton icon={<IoAdd />} onClick={e => onOpenStreet()} />
              </HStack>
              <HStack w={'full'}>
                <Text fontWeight={'bold'} w={'100px'}>گروه:</Text>
                <Select  {...register('name_1')} >
                  <option value={''} >انتخاب گروه</option>
                  {
                    dataGroup?.camera_groups?.map((item) => (
                      <option value={item.id} >{item.label}</option>
                    ))
                  }
                </Select>
              </HStack>
              <HStack w={'full'}>
                <Text fontWeight={'bold'} w={'100px'}>زیر گروه:</Text>
                <Select  {...register('name_1')} >
                  <option value={''} >انتخاب زیر گروه</option>
                  {
                    dataTags?.tags?.map((item) => (
                      <option value={item.id} >{item.label}</option>
                    ))
                  }
                </Select>
                <IconButton icon={<IoAdd />} onClick={e => onOpenTags()} />
              </HStack>


              <HStack w={'full'}>
                <Text fontWeight={'bold'} w={'100px'}>نام دوربین:</Text>
                <Input {...register('name_2')} />
              </HStack>
              <HStack w={'full'}>
                <Text fontWeight={'bold'} w={'100px'}>کیفیت دوربین:</Text>
                <Input {...register('quality')} />
              </HStack>

              <HStack w={'full'}>
                <Text fontWeight={'bold'} w={'100px'}>سخت افزار:</Text>
                <Select {...register('device_type')}>
                  {
                    deviceType?.map((item) => (
                      <option value={item?.label}>{item?.name}</option>
                    ))
                  }
                </Select>
              </HStack>

              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>نوع:</Text>
                <RadioGroup defaultValue='1' {...register('kind')}>
                  <Radio value='1'>ثابت</Radio>
                  <Radio value='0'>مردمی</Radio>
                </RadioGroup>
              </HStack>
              <VStack mt={'20px'} w={'full'}>
                <HStack w={'full'}>
                  <Text fontWeight={'bold'} w={'100px'}>latitude:</Text>
                  <Input type='number' value={clickedPosition?.lat} onChange={e => setClickedPosition({ lng: clickedPosition?.lng, lat: e.target.value })} />
                </HStack>
                <HStack w={'full'}>
                  <Text fontWeight={'bold'} w={'100px'}>longitude:</Text>
                  <Input type='number' value={clickedPosition?.lng} onChange={e => setClickedPosition({ lat: clickedPosition?.lat, lng: e.target.value })} />
                </HStack>
              </VStack>
              <MapWithAccordion setClickedPosition={setClickedPosition} clickedPosition={clickedPosition} />
            </VStack>

          </ModalBody>

          <ModalFooter>
            <Button colorScheme='blue' mr={3} type='submit' isLoading={isCameraMutating}>
              ثبت
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>



      <Modal isOpen={isOpenDelete} onClose={onCloseDelete}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>حذف</ModalHeader>
          <ModalCloseButton />
          <ModalBody fontWeight={'bold'}>
            آیا دوربین حذف شود؟
          </ModalBody>

          <ModalFooter gap={'2px'}>
            <Button variant='outline' onClick={onCloseDelete}>بستن</Button>
            <Button colorScheme='red' mr={3} onClick={e => handleDeleteClick()} >
              حذف
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenExcel} onClose={onCloseExcel}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>آپلود اکسل</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Input type='file' onChange={handleFileChange} />
          </ModalBody>

          <ModalFooter>
            <Button colorScheme='blue' mr={3} onClick={onCloseExcel}>
              بستن
            </Button>
            <Button variant='ghost' onClick={e => handleUploadExcel()}>آپلود</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>


      <Modal isOpen={isOpenDeleteGpu} onClose={onCloseDeleteGpu}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>حذف</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <RadioGroup onChange={e => setDeleteDevice(e)} value={deleteDevice}>
              <Radio value='GPU'>GPU</Radio>
              <Radio value='CPU'>CPU</Radio>
            </RadioGroup>
          </ModalBody>

          <ModalFooter>
            <Button variant={'ghost'} mr={3} onClick={onCloseDeleteGpu}>
              بستن
            </Button>
            <Button colorScheme='blue' onClick={e => submitDeleteDevice()} isLoading={isMutatingDelete}>ارسال</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenTags} onClose={onCloseTags}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmitTags(sendTagsForm)}>
          <ModalHeader>افزودن زیرگروه</ModalHeader>
          <ModalCloseButton />
          <ModalBody as={VStack} gap={'20px'}>
            <HStack w={'100%'} justifyContent={'space-between'}>
              <Text>نام:</Text>
              <Input w={'200px'} {...registerTags('title')} />
            </HStack>
            <HStack w={'100%'} justifyContent={'space-between'}>
              <Text>برچسب:</Text>
              <Input w={'200px'}  {...registerTags('label')} />
            </HStack>
          </ModalBody>

          <ModalFooter>
            <Button colorScheme='blue' variant='ghost' mr={3} onClick={onCloseTags}>
              بستن
            </Button>
            <Button colorScheme='blue' type='submit'>ثبت</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenStreet} onClose={onCloseStreet}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmitStreet(sendStreetForm)}>
          <ModalHeader>افزودن خیابان</ModalHeader>
          <ModalCloseButton />
          <ModalBody as={VStack} gap={'20px'}>
            <HStack w={'100%'} justifyContent={'space-between'}>
              <Text>نام:</Text>
              <Input w={'200px'} {...registerStreet('title')} />
            </HStack>
            <HStack w={'100%'} justifyContent={'space-between'}>
              <Text>برچسب:</Text>
              <Input w={'200px'}  {...registerStreet('label')} />
            </HStack>
          </ModalBody>

          <ModalFooter>
            <Button colorScheme='blue' variant='ghost' mr={3} onClick={onCloseStreet}>
              بستن
            </Button>
            <Button colorScheme='blue' type='submit'>ثبت</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

    </MainLayout>
  );
}

export default Main;
