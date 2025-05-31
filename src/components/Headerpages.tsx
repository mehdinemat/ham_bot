import { Button, ButtonGroup, HStack, IconButton, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Text, useDisclosure, useToast } from '@chakra-ui/react'
import React, { useState } from 'react'
import { AiOutlineFilter } from "react-icons/ai";
import { IoMenu, IoMagnet } from 'react-icons/io5';
import { BooleanParam, useQueryParams, withDefault } from 'use-query-params';
import { IoIosArrowForward } from "react-icons/io";
import { FaTable } from "react-icons/fa";
import useSWRMutation from 'swr/mutation';
import UploadFile from '../components/lib/uploadFile'
const Headerpages = ({ filterButton, title, filter = true, table = false, openTable = false, upload = false, ...props }) => {

  const toast = useToast()

  const { isOpen: isOpenUpload, onOpen: onOpenUpload, onClose: onCloseUpload } = useDisclosure()
  const { isOpen: isOpenUploadImage, onOpen: onOpenUploadImage, onClose: onCloseUploadImage } = useDisclosure()

  const [file, setFile] = useState(null);

  const { trigger, data, error, isMutating } = useSWRMutation(
    '/v2/stream/archive_video',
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
    }
  }
  );
  const { trigger: triggerPhoto, data: dataPhoto, error: errorPhoto, isMutating: isMutatingPhoto } = useSWRMutation(
    '/v2/stream/archive_photo',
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
    }
  }
  );
  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true)
  })


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    try {
      await trigger(file);
    } catch (err) {
      console.error('Upload error:', err);
    }
  };
  const handleSubmitPhoto = async (e) => {
    e.preventDefault();
    if (!file) return;

    try {
      await triggerPhoto(file);
    } catch (err) {
      console.error('Upload error:', err);
    }
  };


  return (
    <HStack w={'100%'} justifyContent={'space-between'} mb={'10px'}>
      <HStack>
        {
          filters?.menu ? <IconButton icon={<IoIosArrowForward />} fontSize={'20px'} onClick={e => setFilters({ menu: !filters?.menu })} /> : <IconButton icon={<IoMenu />} onClick={e => setFilters({ menu: !filters?.menu })} fontSize={'20px'} />
        }

        <Text fontSize={'24px'}>{title}</Text>
      </HStack>

      <HStack alignItems={'end'}>
        {upload && <Button variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={onOpenUpload}>اضافه کردن فیلم آفلاین</Button>}
        {upload && <Button variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={onOpenUploadImage}>اضافه کردن عکس آفلاین</Button>}

        <HStack alignItems={'center'} textAlign={'center'}>
          {
            table && <IconButton icon={<FaTable />} backgroundColor={'#0F172A'} color={'white'} _hover={{ backgroundColor: 'none' }} onClick={openTable} />
          }
          {filter && <Button rightIcon={<AiOutlineFilter fontSize={'20px'} />} variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={filterButton}>فیلتر و جستجو</Button>}
        </HStack>

      </HStack>


      <Modal isOpen={isOpenUpload} onClose={onCloseUpload}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmit}>
          <ModalHeader>آپلود ویدئو </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
            />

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
        <ModalContent as={'form'} onSubmit={handleSubmitPhoto}>
          <ModalHeader>آپلود عکس </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
            />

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
