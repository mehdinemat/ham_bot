import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, IconButton, Checkbox, RadioGroup, Radio } from '@chakra-ui/react'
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
    option: withDefault(BooleanParam, 1),
    force_analyze: withDefault(BooleanParam, false),
    sort_field: withDefault(StringParam, 'created_at')
  })

  return (
    <VStack w={'100%'} gap={'20px'}>
      <Tabs color={'white'} w={'100%'} variant='unstyled' colorScheme='green' isFitted >
        <TabList gap={'10px'}>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>فیلترها</Tab>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>عامل</Tab>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>جامعه هدف</Tab>
        </TabList>

        <TabPanels >
          <TabPanel>
            <VStack>
              <Text textAlign={'start'} w={'100%'} mt={'10px'}>فیلتر کردن بر اساس:</Text>

              <VStack w={'100%'} alignItems={'start'}>

                <Text>پردازش:</Text>
                <HStack mr={4}>
                  <Checkbox isChecked={filters?.force_analyze} onChange={e => {
                    if (e.target.checked) {
                      setFilters({ force_analyze: true })
                    } else {
                      setFilters({ force_analyze: false })
                    }
                  }}></Checkbox>
                  <Text fontSize={'xs'}>پرداش سریع</Text>
                </HStack>
                <Text> سورت:</Text>
                <HStack mr={4}>
                  <Checkbox isChecked={filters?.sort_field == 'analyzed_at'} onChange={e => {
                    if (e.target.checked) {
                      setFilters({ sort_field: 'analyzed_at' })
                    } else {
                      setFilters({ sort_field: 'created_at' })
                    }
                  }}></Checkbox>
                  <Text fontSize={'xs'}>تاریخ آنالیز</Text>
                </HStack>
              </VStack>
            </VStack>
          </TabPanel>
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
