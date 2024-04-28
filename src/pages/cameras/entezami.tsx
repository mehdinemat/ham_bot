import { HStack, IconButton, SimpleGrid, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import { IoIosArrowBack } from 'react-icons/io'
import CameraCard from '../../components/card/camera-card'
import Pagination from '../../components/Pagination'
import SubLayout from '../../components/ui/sub-layout'
import MainLayout from '../../components/ui/main-layout'

const cams = [
  'cam-khz-1',
  'cam-khz-2',
  'cam-khz-3',
  'cam-khz-4',
  'cam-mz-bridge',
  'cam-mz-bs',
  // 'cam-khz-4'
]

const Entezami = () => {
  const handlePageChange = (pageNumber) => {
    // setCurrentPage(pageNumber);
    // setFilters({ page: pageNumber })
    // You can also fetch data from backend based on the selected page number
  };
  return (
    <MainLayout>
      <HStack>
        <SubLayout />

        <VStack marginRight={'500px'} paddingY={'30px'} px={'20px'} overflowY={'scroll'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} h={'100vh'} gap={'20px'}>
          <HStack w={'100%'} justifyContent={'space-between'}>
            <Text color={'white'} w={'100%'} textAlign={'start'} fontSize={'22px'}>دوربین های آنلاین انتظامی</Text>

          </HStack>
          <VStack h={'100%'} justifyContent={'space-between'}>
            <SimpleGrid columns={[2, 2, 3]} spacing={8} w={'100%'}  >
              {
                cams?.map((item) => (
                  <CameraCard type={'entezami'} src={`https://streamer.d.aiengines.ir/${item}/index.m3u8`} />
                ))
              }
            </SimpleGrid>
            {/* <Pagination currentPage={2}
            totalPages={20}
            onPageChange={handlePageChange}
          /> */}
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>

  )
}

export default Entezami
