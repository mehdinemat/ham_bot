import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, Checkbox, CheckboxGroup, Stack, Select } from '@chakra-ui/react'
import { color } from 'framer-motion'
import React, { useEffect, useState } from 'react'
import { ArrayParam, BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import { DebouncedInput } from '../base/input'
import useSWR from 'swr'

const SubArchive = ({ dataGroup }) => {

  const [params, setParams] = useState('')

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    cam_id: withDefault(StringParam, ''),
    national_code: withDefault(StringParam, ''),
    date: withDefault(StringParam, ''),
    page: withDefault(NumberParam, 1),
    unseen: withDefault(BooleanParam, false),
    deleted: withDefault(BooleanParam, false),
    confirmed: withDefault(BooleanParam, true),
    camera: withDefault(BooleanParam, false),
    contention: withDefault(BooleanParam, false),
    limitPage: withDefault(NumberParam, 9),
    option: withDefault(BooleanParam, 1),
    show_police_camera: withDefault(BooleanParam, 0),
    kind: withDefault(ArrayParam, [0, 1]),
    is_streaming: withDefault(ArrayParam, [1]),
    camera_type: withDefault(ArrayParam, ['sabet', 'mardomi']),
    leader_group_id: withDefault(StringParam, ''),

  })

  useEffect(() => {
    setParams({
      name: filters?.name,
      phone_number: filters?.phone_number,
      cam_id: filters?.cam_id,
      national_code: filters?.national_code,
      date: filters?.date,
      page: filters?.page,
      unseen: filters?.unseen,
      deleted: filters?.deleted,
      confirmed: filters?.confirmed,
      camera: filters?.camera,
      contention: filters?.contention,
      limitPage: filters?.limitPage || 9,
      show_police_camera: filters?.show_police_camera
    })
  }, [filters])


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
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>فیلتر ها</Tab>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>عامل</Tab>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>جامعه هدف</Tab>
        </TabList>

        <TabPanels >
          <TabPanel px={0}>

            <VStack w={'100%'} alignItems={'start'}>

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
          </TabPanel>
          <TabPanel px={0}>
            <VStack >
              <Input as={DebouncedInput} color={'white'} placeholder='نام و نام خانوادگی عامل' onChange={e => setFilters({ name: e })} />
              <Input as={DebouncedInput} placeholder='شماره موبایل عامل' onChange={e => setFilters({ phone_number: e })} />
              <Input as={DebouncedInput} placeholder='شناسه دوربین' onChange={e => setFilters({ cam_id: e })} />
              <Input as={DebouncedInput} placeholder='کد ملی' onChange={e => setFilters({ national_number: e })} />
              <Input as={DebouncedInput} placeholder='فیلتر تاریخ' onChange={e => setFilters({ national_number: e })} />

              <VStack w={'100%'} alignItems={'start'} mt={'5px'}>
                <Text>نمایش دوربین ها براساس:</Text>
                <HStack>
                  <Checkbox size={'lg'} isChecked={(!!filters?.show_police_camera)} onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({ page: 1, show_police_camera: true })
                    }
                    else {
                      setFilters({ page: 1, show_police_camera: false })
                    }
                  }}></Checkbox>
                  <Text>دوربین پلیس</Text>
                </HStack>
                <HStack>
                  <Checkbox size={'lg'} isChecked={(!!filters?.unseen)} onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({ page: 1, unseen: true })
                    }
                    else {
                      setFilters({ page: 1, unseen: false })
                    }
                  }}></Checkbox>
                  <Text>دیده نشده</Text>
                </HStack>
                <HStack>
                  <Checkbox isChecked={(!!filters?.confirmed)} size={'lg'} onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({ page: 1, confirmed: true })
                    }
                    else {
                      setFilters({ page: 1, confirmed: false })
                    }
                  }}></Checkbox>
                  <Text>تایید شده</Text>
                </HStack>
                <HStack>
                  <Checkbox isChecked={(!!filters?.deleted)} size={'lg'} onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({ page: 1, deleted: true })
                    }
                    else {
                      setFilters({ page: 1, deleted: false })
                    }
                  }}></Checkbox>
                  <Text>حذف شده</Text>
                </HStack>
                <HStack>
                  <Checkbox isChecked={(!!filters?.camera)} size={'lg'} onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({ page: 1, camera: true })
                    }
                    else {
                      setFilters({ page: 1, camera: false })
                    }
                  }}></Checkbox>
                  <Text>دوربین خارجی</Text>
                </HStack>
                <HStack>
                  <Checkbox size={'lg'} isChecked={(!!filters?.contention)} onChange={(e) => {
                    if (e.target.checked) {
                      setFilters({ page: 1, contention: true })
                    }
                    else {
                      setFilters({ page: 1, contention: false })
                    }
                  }}></Checkbox>
                  <Text>درگیری ها</Text>
                </HStack>
              </VStack>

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

export default SubArchive
