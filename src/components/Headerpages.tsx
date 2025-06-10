import { Button, ButtonGroup, HStack, IconButton, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Radio, RadioGroup, Select, Text, Textarea, useDisclosure, useToast, VStack } from '@chakra-ui/react'
import React, { useEffect, useMemo, useState } from 'react'
import { AiOutlineFilter } from "react-icons/ai";
import { IoMenu, IoMagnet, IoPlay } from 'react-icons/io5';
import { BooleanParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import { IoIosArrowForward, IoIosPause } from "react-icons/io";
import { FaTable } from "react-icons/fa";
import useSWRMutation from 'swr/mutation';
import UploadFile from '../components/lib/uploadFile'
import MapWithAccordion from './ui/MapWithAccordion';
import { useForm } from 'react-hook-form';
import Iran from '../../public/Iran.json'
import _ from 'lodash';


const Headerpages = ({ filterButton, title, filter = true, table = false, openTable = false, upload = false, identity = false, stopRequest, setStopRequest, stopActivity = false, ...props }) => {

  const toast = useToast()

  const { register, setValue, getValues, handleSubmit, reset, watch } = useForm()


  const { isOpen: isOpenUpload, onOpen: onOpenUpload, onClose: onCloseUpload } = useDisclosure()
  const { isOpen: isOpenUploadImage, onOpen: onOpenUploadImage, onClose: onCloseUploadImage } = useDisclosure()

  const [file, setFile] = useState(null);
  const [files, setFiles] = useState(null);
  const [clickedPosition, setClickedPosition] = useState({ lat: 35.6892, lng: 51.3890 });

  const IranList = useMemo(() => _.groupBy(Iran, 'province'), [Iran])


  const { trigger, data, error, isMutating } = useSWRMutation(
    '/v2/stream/archive_videos',
    UploadFile, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد .",
        status: 'success',
        duration: 5000,
        isClosable: true,
      })
      onCloseUpload()
      props?.mutate()
      reset()
    }
  }
  );
  const { trigger: triggerPhoto, data: dataPhoto, error: errorPhoto, isMutating: isMutatingPhoto } = useSWRMutation(
    '/v2/stream/archive_images',
    UploadFile, {
    onSuccess: () => {
      toast({
        title: 'موفق.',
        description: "عملیات با موفقیت انجام شد .",
        status: 'success',
        duration: 5000,
        isClosable: true,
      })
      onCloseUploadImage()
      props?.mutate()
      reset()
    }
  }
  );
  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    province: withDefault(StringParam, 'مرکزی'),

  })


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
      await trigger({ ...e, files, clickedPosition });
    } catch (err) {
      console.error('Upload error:', err);
    }
  };

  useEffect(() => {
    setFilters({ province: watch('province') })
    setValue('city', IranList?.[watch('province')]?.[0]?.city)
  }, [watch('province')])

  const handleSubmitPhoto = async (e) => {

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
      await triggerPhoto({ ...e, files, clickedPosition });
    } catch (err) {
      console.error('Upload error:', err);
    }
  };

  useEffect(() => {
    setFiles(null)
    reset()
  }, [isOpenUploadImage, isOpenUpload])
  return (
    <HStack w={'100%'} justifyContent={'space-between'} mb={'10px'}>
      <HStack>

        {/* {
          filters?.menu ? <IconButton icon={<IoIosArrowForward />} fontSize={'20px'} onClick={e => setFilters({ menu: !filters?.menu })} /> : <IconButton icon={<IoMenu />} onClick={e => setFilters({ menu: !filters?.menu })} fontSize={'20px'} />
        } */}

        <Text fontSize={'24px'}>{title}</Text>
      </HStack>

      <HStack alignItems={'center'}>
        {stopActivity && <HStack>
          <IconButton icon={stopRequest ? <IoPlay color="white" /> : <IoIosPause color="white" />} variant={'solid'} bgColor={'#0F172A'} onClick={e => setStopRequest(!stopRequest)} />
        </HStack>}
        {upload && <Button variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={onOpenUpload}>اضافه کردن فیلم آفلاین</Button>}
        {upload && <Button variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={onOpenUploadImage}>اضافه کردن عکس آفلاین</Button>}
        {
          identity && <Button variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={props?.onOpen}>آپلود تصاویر جدید</Button>
        }
        {
          identity && <Button variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={props?.onOpenLink}>افزودن تصاویر با آدرس</Button>
        }

        <HStack alignItems={'center'} textAlign={'center'}>
          {
            table && <IconButton icon={<FaTable />} backgroundColor={'#0F172A'} color={'white'} _hover={{ backgroundColor: 'none' }} onClick={openTable} />
          }
          {filter && <Button rightIcon={<AiOutlineFilter fontSize={'20px'} />} variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={filterButton}>فیلتر و جستجو</Button>}
        </HStack>

      </HStack>


      <Modal isOpen={isOpenUpload} onClose={onCloseUpload}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmit(handleSubmit2)}>
          <ModalHeader>آپلود ویدئو </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <input type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files))} />

            <VStack w={'100%'} alignItems={'start'} mt={'20px'}>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>استان:</Text>
                <Select  {...register('province')} w={'200px'}>
                  {
                    Object.keys(IranList)?.map((item) => (
                      <option value={item}>{item}</option>
                    ))
                  }
                </Select>
              </HStack>
              <HStack >
                <Text fontWeight={'bold'} w={'100px'}>شهر:</Text>
                {
                  <Select  {...register('city')} w={'200px'}>
                    {
                      IranList?.[filters?.province]?.map((item) => (
                        <option value={item?.city}>{item?.city}</option>
                      ))
                    }
                  </Select>
                }
              </HStack>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>گروه:</Text>
                <Input {...register('name_1')} w={'200px'} />
              </HStack>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>نام دوربین:</Text>
                <Input {...register('name_2')} w={'200px'} />
              </HStack>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>کیفیت دوربین:</Text>
                <Input {...register('quality')} w={'200px'} />
              </HStack>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>نوع:</Text>
                <RadioGroup defaultValue='1'>
                  <Radio value='1'>ثابت</Radio>
                  <Radio value='0'>مردمی</Radio>
                </RadioGroup>
              </HStack>
              <MapWithAccordion setClickedPosition={setClickedPosition} clickedPosition={clickedPosition} />
            </VStack>

          </ModalBody>

          <ModalFooter>
            <Button variant='ghost' colorScheme='black' mr={3} onClick={onCloseUpload}>
              بستن
            </Button>
            <Button backgroundColor={'#0F172A'} color={'white'} type="submit" isLoading={isMutating}>ارسال</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      <Modal isOpen={isOpenUploadImage} onClose={onCloseUploadImage}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmit(handleSubmitPhoto)}>
          <ModalHeader>آپلود عکس </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <input type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files))} />



            <VStack w={'100%'} alignItems={'start'} mt={'20px'}>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>استان:</Text>
                <Select  {...register('province')} w={'200px'}>
                  {
                    Object.keys(IranList)?.map((item) => (
                      <option value={item}>{item}</option>
                    ))
                  }
                </Select>
              </HStack>
              <HStack >
                <Text fontWeight={'bold'} w={'100px'}>شهر:</Text>
                {
                  <Select  {...register('city')} w={'200px'}>
                    {
                      IranList?.[filters?.province]?.map((item) => (
                        <option value={item?.city}>{item?.city}</option>
                      ))
                    }
                  </Select>
                }
              </HStack>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>گروه:</Text>
                <Input {...register('name_1')} w={'200px'} />
              </HStack>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>نام دوربین:</Text>
                <Input {...register('name_2')} w={'200px'} />
              </HStack>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>کیفیت دوربین:</Text>
                <Input {...register('quality')} w={'200px'} />
              </HStack>
              <HStack>
                <Text fontWeight={'bold'} w={'100px'}>نوع:</Text>
                <RadioGroup defaultValue='1'>
                  <Radio value='1'>ثابت</Radio>
                  <Radio value='0'>مردمی</Radio>
                </RadioGroup>
              </HStack>
              <MapWithAccordion setClickedPosition={setClickedPosition} clickedPosition={clickedPosition} />
            </VStack>

          </ModalBody>

          <ModalFooter>
            <Button variant='ghost' colorScheme='black' mr={3} onClick={onCloseUploadImage}>
              بستن
            </Button>
            <Button backgroundColor={'#0F172A'} color={'white'} type="submit" isLoading={isMutatingPhoto}>ارسال</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

    </HStack>
  )
}

export default Headerpages
