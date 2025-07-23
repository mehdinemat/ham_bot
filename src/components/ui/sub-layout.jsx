import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, IconButton, Checkbox, RadioGroup, Radio, CheckboxGroup, Stack, Select } from '@chakra-ui/react'
import { color } from 'framer-motion'
import React from 'react'
import { ArrayParam, BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import { DebouncedInput } from '../base/input'
import { IoRefresh } from "react-icons/io5";
import useSWR from 'swr'

const SubLayout = ({ dataGroup }) => {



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
    sort_field: withDefault(StringParam, 'created_at'),
    kind: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [1]),
    camera_type: withDefault(ArrayParam, ['sabet', 'mardomi']),
    leader_group_id: withDefault(StringParam, ''),
    status: withDefault(StringParam, ''),
    online: withDefault(StringParam, '')
  })



  const handleChange = (selected) => {
    setFilters({ kind: selected });
  };
  const handleChangeStreaming = (selected) => {
    setFilters({ is_streaming: selected });
  };
  const handleChangeCameraType = (selected) => {
    setFilters({ camera_type: selected });
  };

  return (
    <VStack w={'100%'} gap={'20px'}>
      <Tabs color={'white'} w={'100%'} variant='unstyled' colorScheme='green' isFitted >
        <TabList gap={'10px'}>
          {/* <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>فیلترها</Tab> */}
          {/* <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>عامل</Tab>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>جامعه هدف</Tab> */}
        </TabList>

        <TabPanels >
          <TabPanel>
            <VStack>
              <Text textAlign={'start'} w={'100%'} mt={'10px'}>فیلتر کردن بر اساس:</Text>

              <VStack w={'100%'} alignItems={'start'}>

                <Text mt={'10px'}>نوع پردازش:</Text>
                <CheckboxGroup value={filters.is_streaming?.map(String)} onChange={handleChangeStreaming}>
                  <Stack spacing={3} direction="column">
                    <Checkbox value={'1'}>
                      پردازش برخط
                    </Checkbox>
                  </Stack>
                  <Stack spacing={3} direction="column">
                    <Checkbox value={'0'}>
                      عدم پردازش برخط
                    </Checkbox>
                  </Stack>
                </CheckboxGroup>

                <Text mt={'10px'}>وضعیت:</Text>
                <CheckboxGroup value={'1'} >
                  <Stack spacing={3} direction="column">
                    <Checkbox isChecked={filters?.status == 'true'} onChange={e => {
                      if (e.target.checked) {
                        setFilters({ status: 'true' })
                      } else {
                        setFilters({ status: '' })
                      }
                    }}>
                      فعال
                    </Checkbox>
                  </Stack>
                  <Stack spacing={3} direction="column">
                    <Checkbox isChecked={filters?.status == 'false'} onChange={e => {
                      if (e.target.checked) {
                        setFilters({ status: 'false' })
                      } else {
                        setFilters({ status: '' })
                      }
                    }}>
                      غیرفعال
                    </Checkbox>
                  </Stack>
                </CheckboxGroup>

                <Text mt={'10px'}>وضعیت برخط بودن:</Text>
                <CheckboxGroup value={'1'} >
                  <Stack spacing={3} direction="column">
                    <Checkbox isChecked={filters?.online == 'true'} onChange={e => {
                      if (e.target.checked) {
                        setFilters({ online: 'true' })
                      } else {
                        setFilters({ online: '' })
                      }
                    }}>
                      آنلاین
                    </Checkbox>
                  </Stack>
                  <Stack spacing={3} direction="column">
                    <Checkbox isChecked={filters?.online == 'false'} onChange={e => {
                      if (e.target.checked) {
                        setFilters({ online: 'false' })
                      } else {
                        setFilters({ online: '' })
                      }
                    }}>
                      آفلاین
                    </Checkbox>
                  </Stack>
                </CheckboxGroup>

                <Text mt={'10px'}>نوع:</Text>
                <CheckboxGroup value={filters.kind?.map(String)} onChange={handleChange}>
                  <Stack spacing={3} direction="column">
                    <Checkbox value={'0'}>
                      ثابت
                    </Checkbox>
                  </Stack>
                  <Stack spacing={3} direction="column">
                    <Checkbox value={'1'}>
                      مردمی
                    </Checkbox>
                  </Stack>
                </CheckboxGroup>
                <Text mt={'10px'}>نام گروه:</Text>
                <Select p={1} className="p-1 vazir" color={'white'} onChange={e => setFilters({ leader_group_id: e.target.value })} value={filters.leader_group_id} w={'100%'} >
                  <option value={''} style={{ background: '#1d2939' }}>انتخاب گروه</option>
                  {
                    dataGroup?.camera_groups?.map((item) => (
                      <option value={item.id} style={{ background: '#1d2939' }}>{item.label}</option>
                    ))
                  }
                </Select>

              </VStack>
            </VStack>
          </TabPanel>

        </TabPanels>
      </Tabs>
    </VStack>

  )
}

export default SubLayout
