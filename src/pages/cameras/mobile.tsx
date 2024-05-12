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

  const { data: dataMobile, isLoading, error } = useSWR(`/v1/camera_manager/camera_id_lst?${new URLSearchParams(params || '')}`, { refreshInterval: 5000 })
  const { data: dataUser, isLoading: isLoadingUser, error: errorUser } = useSWR(`/v1/camera_manager/get_camera_id_to_name?all=true`, { refreshInterval: 5000 })

  const handlePageChange = (pageNumber) => {
    // setCurrentPage(pageNumber);
    setFilters({ page: pageNumber })
    // You can also fetch data from backend based on the selected page number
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
     <VStack marginRight={filters?.menu ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'} minH={'100vh'}>
     <Headerpages filterButton={onOpenFilter} title={'دوربین های آنلاین موبایل'}/>

          <VStack h={'100%'} justifyContent={'space-between'} w={'100%'} >
            <SimpleGrid columns={[2, 2, 3]} spacing={4} w={'100%'}  >
              {
                dataMobile?.map((item) => (
                  (dataUser?.data[item].type != 'camera') && <CameraCard type={'mobile'} item={item} dataUser={dataUser} />
                ))
              }
            </SimpleGrid>
            <Pagination currentPage={1}
              totalPages={1}
              onPageChange={handlePageChange}
            />
          </VStack>
        </VStack>
      </HStack>
      <DrawerSetting isOpen={isOpen} onClose={onClose} onOpen={onOpen} setFilters={setFilters} filters={filters} />

      <Modal isOpen={isOpenModal} onClose={onCloseModal}>
        <ModalOverlay />
        <ModalContent>
          <ModalBody p={0}>
            <Player1 src={`https://srhls.aiengines.ir/hls/${filters?.stream_id}.m3u8`} />
          </ModalBody>

        </ModalContent>
      </Modal>
    </MainLayout>

  )
}

export default Mobile
