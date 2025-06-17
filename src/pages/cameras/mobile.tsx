import { Button, Drawer, DrawerBody, DrawerContent, DrawerHeader, DrawerOverlay, FormControl, FormLabel, HStack, IconButton, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Radio, RadioGroup, SimpleGrid, Text, VStack, useDisclosure } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination';
import SubLayout from '../../components/ui/sub-layout';
import useSWR from 'swr';
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params';
import MainLayout from '../../components/ui/main-layout';
import { IoSettingsOutline } from 'react-icons/io5';
import DrawerSetting from '../../components/DrawerSetting'
import Player1 from '../../components/players';
import FilterDrawer from '../../components/FilterDrawer';
import Headerpages from '../../components/Headerpages';
import { getConfig } from '../../config';
const Mobile = () => {

  const { isOpen, onOpen, onClose } = useDisclosure();
  const btnRef = React.useRef();
  const { isOpen: isOpenModal, onOpen: onOpenModal, onClose: onCloseModal } = useDisclosure()
  const { isOpen: isOpenFilter, onClose: onCloseFilter, onOpen: onOpenFilter } = useDisclosure()

  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    toggle: withDefault(StringParam, 'false'),
    stream: withDefault(NumberParam, 0),
    option: withDefault(BooleanParam, 1),
    stream_id: withDefault(StringParam, ''),
    menu: withDefault(BooleanParam, true)
  })

  const [params, setParams] = useState({
    page: filters?.page,
  })


  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };

  useEffect(() => {
    if (!isOpenModal) {
      setFilters({ stream_id: '' })
    }
  }, [isOpenModal])

  return (
    <MainLayout>
      <HStack backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} minH={'100vh'}>
        <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'دوربین های آنلاین موبایل'} sidebar={<SubLayout />} />
       
      </HStack>
      <DrawerSetting isOpen={isOpen} onClose={onClose} onOpen={onOpen} setFilters={setFilters} filters={filters} />

      <Modal isOpen={isOpenModal} onClose={onCloseModal}>
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>
            <Player1 src={`${getConfig()?.HLS_BASE_URL}${filters?.stream_id}.m3u8`} />
          </ModalBody>

        </ModalContent>
      </Modal>
    </MainLayout>
  )
}

export default Mobile
