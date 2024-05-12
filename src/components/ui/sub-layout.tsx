import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, IconButton } from '@chakra-ui/react'
import { color } from 'framer-motion'
import React from 'react'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import { DebouncedInput } from '../../components/base/input'
import { IoRefresh } from "react-icons/io5";

const SubLayout = () => {

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    id: withDefault(StringParam, ''),
    national_number: withDefault(StringParam, ''),
    city: withDefault(StringParam, ''),
    data: withDefault(StringParam, ''),
    toggle: withDefault(StringParam, 'false'),
    option: withDefault(BooleanParam, 1)
  })

  return (
    // <Box
    //   position="fixed"
    //   right={filters?.option ? '250px' : '0px'}
    //   top={0}
    //   bottom={0}
    //   borderRadius={'0'}
    //   width="220px"
    //   backgroundColor="#404099"
    //   padding="4"
    //   sx={{ '::-webkit-scrollbar': { display: 'none' }, 'scrollbar-width': 'none', '-ms-overflow-style': 'none' }}
    //   borderLeft={'1px'}
    //   overflowY={'scroll'}
    //   zIndex={0}
    //   transition={'.4s'}
    // >
      <VStack w={'100%'} gap={'20px'}>
        {/* <HStack>
          <Text color={'white'} fontSize={'18px'} textAlign={'start'} w={'100%'} _placeholder={{ textColor: 'white' }}>جستجوی پیشرفته</Text>
          <IconButton onClick={e => setFilters({ toggle: (filters?.toggle == 'false' ? 'true' : 'false') })} icon={<IoRefresh />} fontSize={'20px'} color={'white'} _hover={{ backgroundColor: 'none' }} variant={'ghost'} />
        </HStack> */}
        <Tabs color={'white'} w={'100%'} variant='unstyled' colorScheme='green' isFitted >
          <TabList gap={'10px'}>
            <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>عامل</Tab>
            <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>جامعه هدف</Tab>
          </TabList>

          <TabPanels >
            <TabPanel px={0}>
              <VStack >
                <Input as={DebouncedInput} placeholder='نام و نام خانوادگی عامل' onChange={e => setFilters({ name: e })} />
                <Input as={DebouncedInput} placeholder='شماره موبایل عامل' onChange={e => setFilters({ phone_number: e })} />
                <Input as={DebouncedInput} placeholder='شناسه عامل' onChange={e => setFilters({ id: e })} />
                <Input as={DebouncedInput} placeholder='کد ملی' onChange={e => setFilters({ national_number: e })} />
                <Input as={DebouncedInput} placeholder='استان یا شهرستان عامل' onChange={e => setFilters({ city: e })} />
                <Input as={DebouncedInput} placeholder='فیلتر تاریخ' onChange={e => setFilters({ data: e })} />

              </VStack>
            </TabPanel>
            <TabPanel>
              <p>two!</p>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </VStack>

  )
}

export default SubLayout
