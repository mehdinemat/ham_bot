import { Badge, Box, Button, Card, Checkbox, Grid, GridItem, HStack, IconButton, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Select, Table, TableCaption, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure, useToast, VStack } from '@chakra-ui/react'
import MainLayout from '../../components/ui/main-layout'
import { BooleanParam, useQueryParams, withDefault } from 'use-query-params'
import useSWR from 'swr'


const Index = () => {

  const toast = useToast()

  const { data: dataNotif, isLoading } = useSWR(`/v2/agent_manager/notification`)

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
  })


  return (
    <MainLayout>
      <HStack colSpan={8} backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} w={'100%'} height={'100vh'} overflowY={'scroll'}>
        {/* <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout />} /> */}

        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} justifyContent={'space-between'} mt={window.innerWidth > 1600 ? '0px' : '0px'} height={'100vh'}>

          <VStack padding={'15px'} pt={'35px'} w={'100%'} alignItems={'start'} gap={'20px'} display={{ base: 'none', lg: 'flex' }} >
            <HStack w={'100%'} justifyContent={'end'} >
              <Button backgroundColor={'#0F172A'} color={'white'} m={'10px'}>salam</Button>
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
                  </Tr>
                </Thead>
                <Tbody>
                  {
                    dataNotif?.data?.map((item, index) => (
                      <Tr>
                        <Td>{index + 1}</Td>
                        <Td></Td>
                        <Td ></Td>
                      </Tr>
                    ))
                  }
                </Tbody>
              </Table>
            </TableContainer>

          </VStack >

        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Index
