import { Badge, Box, Button, Card, Checkbox, Grid, GridItem, HStack, IconButton, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Select, Table, TableCaption, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure, useToast, VStack } from '@chakra-ui/react'
import MainLayout from '../../components/ui/main-layout'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'
import Pagination from '../../components/Pagination2'
import { IoRefresh } from 'react-icons/io5'
import useSWRMutation from 'swr/mutation'
import { getApi } from '../../components/lib/api'
import GridTable from '../../components/table/gridTable'
import SubLayout from '../../components/ui/sub-layout'
import SubSms from '../../components/ui/sub-sms'
import FilterDrawer from '../../components/FilterDrawer'
import Headerpages from '../../components/Headerpages'
const postRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi()
  return api.post(url + `${id}`)
}

const Index = () => {

  const toast = useToast()

  const { isOpen: isOpenFilter, onOpen: onOpenFilter, onClose: onCloseFilter } = useDisclosure()

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    page: withDefault(NumberParam, 1),
    sms_type: withDefault(StringParam, 'all')
  })

  const { data: dataNotif, isLoading, mutate } = useSWR(`/v2/agent_manager/notification?page=${filters?.page}`)

  const { trigger: triggerRefresh } = useSWRMutation(`/v2/agent_manager/check_delivery/`, postRequest, {
    onSuccess: () => {
      mutate()
    }
  })

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber })
  };

  const handleRefreshStatus = (id) => {
    triggerRefresh({ id })
  }

  return (
    <MainLayout>
      <HStack colSpan={8} backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} w={'100%'} height={'100vh'} overflowY={'scroll'}>
        <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubSms setFilters={setFilters} filters={filters} />} />

        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} justifyContent={'space-between'} mt={window.innerWidth > 1600 ? '0px' : '0px'} height={'100vh'}>

          <VStack padding={'15px'} pt={'35px'} w={'100%'} alignItems={'start'} gap={'20px'} display={{ base: 'none', lg: 'flex' }} >
            <HStack w={'100%'} justifyContent={'end'} >
              <Headerpages filterButton={onOpenFilter} title={'فریم های آرشیو شده'} />
              {/* <Button backgroundColor={'#0F172A'} color={'white'} m={'10px'}>salam</Button> */}
            </HStack>
            <TableContainer w={'100%'} as={Card}>
              <Table variant='simple'>
                <Thead>
                  <Tr>
                    <Th>ردیف</Th>
                    <Th>ارسال کننده</Th>
                    <Th >دریافت کننده</Th>
                    <Th >متن پیام</Th>
                    <Th >پیامک یا نوتیفیکیشن</Th>
                    <Th >وضعیت</Th>
                    <Th></Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {
                    dataNotif?.data?.map((item, index) => (
                      <Tr>
                        <Td>{(((filters?.page - 1) * 10) + (index + 1))}</Td>
                        <Td>{item?.owner == 'operator' ? 'اپراتور' : item?._bina_agent}</Td>
                        <Td >{item?.owner != 'operator' ? 'اپراتور' : item?._bina_agent}</Td>
                        <Td whiteSpace={'normal'} w={'300px'}>{item?.feedback}</Td>
                        <Td ></Td>
                        <Td >{item?.notification_delivery_status}</Td>
                        <Td><IconButton icon={<IoRefresh />} onClick={e => handleRefreshStatus(item?.message_id)} /></Td>
                      </Tr>
                    ))
                  }
                </Tbody>
              </Table>
            </TableContainer>
            <Pagination
              currentPage={parseInt(filters?.page)}
              totalPages={Math.ceil((dataNotif?.total_count) / 10)}
              onPageChange={handlePageChange}
              totalCount={dataNotif?.total_count}
              textSize='13px'
            />
          </VStack >



        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Index
