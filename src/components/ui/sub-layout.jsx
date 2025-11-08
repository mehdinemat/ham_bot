import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, IconButton, Checkbox, RadioGroup, Radio, CheckboxGroup, Stack, Select, Tooltip, Divider } from '@chakra-ui/react'
import { color } from 'framer-motion'
import React, { useEffect, useRef, useState } from 'react'
import { ArrayParam, BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import { DebouncedInput } from '../base/input'
import { IoRefresh } from "react-icons/io5";
import useSWR from 'swr'
import { IoFlashOutline } from "react-icons/io5";
import { useLocation } from 'react-router-dom'
import SubStreamFilters from './sub-stream-filters'
import { MdOutlineResetTv } from 'react-icons/md'

const SubLayout = ({ dataGroup, mounted, setMounted, setKind, kind, setStreaming, isStreaming, multiSubNav, streamFilters, setStreamFilters, fScore = false, proccess = false, proccessFilter = true, manageHls = false, handleClickResetStream, handleCLickRefresh }) => {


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
    is_streaming: withDefault(ArrayParam, [1, 0]),
    camera_type: withDefault(ArrayParam, ['sabet', 'mardomi']),
    leader_group_id: withDefault(StringParam, ''),
    status: withDefault(StringParam, ''),
    online: withDefault(ArrayParam, [1, 0]),
    surface: withDefault(StringParam, ''),
    fscore: withDefault(StringParam, '')
  })
  const location = useLocation();


  useEffect(() => {
    setMounted(false)
    setStreaming(false)
    setKind(false)
  }, [location.pathname])

  const handleChange = (selected) => {
    setFilters({ kind: selected });
  };
  const handleChangeStreaming = (selected) => {
    setFilters({ is_streaming: selected });
  };
  const handleChangeOnline = (selected) => {
    setFilters({ online: selected });
  };
  const handleChangeCameraType = (selected) => {
    setFilters({ camera_type: selected });
  };

  useEffect(() => {
    console.log(mounted)
    if (!mounted) {
      setMounted(true)
      return;
    }
    if (filters) {
      const { online } = filters;

      const filtersToSave = {
        ...JSON.parse(localStorage.getItem("myFilters")),
        online
      };

      localStorage.setItem("myFilters", JSON.stringify(filtersToSave));
    }
  }, [filters?.online]);

  useEffect(() => {
    if (!kind) {
      setKind(true)
      return;
    }
    if (filters) {
      const { kind } = filters;

      const filtersToSave = {
        ...JSON.parse(localStorage.getItem("myFilters")),
        kind,
      };

      localStorage.setItem("myFilters", JSON.stringify(filtersToSave));
    }
  }, [JSON.stringify(filters?.kind)]);

  useEffect(() => {
    console.log(isStreaming)
    if (!isStreaming) {
      setStreaming(true)
      return;
    }
    if (filters) {
      const { is_streaming } = filters;

      const filtersToSave = {
        ...JSON.parse(localStorage.getItem("myFilters")),
        is_streaming,
      };

      localStorage.setItem("myFilters", JSON.stringify(filtersToSave));
    }
  }, [JSON.stringify(filters?.is_streaming)]);

  const handleSetFilter = () => {
    const stored = localStorage.getItem("myFilters");
    if (stored) {
      const parsedFilters = JSON.parse(stored);

      // Apply only the expected keys
      const newFilters = {
        is_streaming: parsedFilters.is_streaming ?? null,
        kind: parsedFilters.kind ?? null,
        online: parsedFilters.online ?? null,
      };

      setFilters(prev => ({
        ...prev,
        ...newFilters,
      }));
    }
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
            <HStack w={"100%"} gap={6} align={"flex-start"}>
              {multiSubNav && (
                <Box
                  maxW={'360px'}
                  borderLeftWidth={"1px"}
                  borderLeftColor={'gray.500'}
                  pl={4}
                >
                  <Text mb={3} fontSize={"16px"} fontWeight="semibold">فیلتر بر اساس ویژگی های فردی</Text>
                  <SubStreamFilters filters={streamFilters} setFilters={setStreamFilters} />
                </Box>
              )}
              {
                manageHls && <Box
                  maxW={'360px'}
                  borderLeftWidth={"1px"}
                  borderLeftColor={'gray.500'}
                  pl={4} w={'100%'}
                >
                  <Text mb={3} fontSize={"16px"} fontWeight="semibold">مدیریت استریم ها</Text>
                  <HStack mt={6} gap={6} color={"white"} w={'100%'}>
                  
                    <Tooltip label='ریست'>
                      <IconButton icon={<MdOutlineResetTv />} colorScheme='blue' onClick={e => handleClickResetStream()} />
                    </Tooltip>
                  </HStack>
                </Box>
              }
              {/* <Box
                flex={1}
                width={'100%'}
                borderLeftWidth={"1px"}
                borderLeftColor={'gray.500'}
                pl={4}
                height={'100%'}
              >
                <Text mb={3} fontSize={"16px"} fontWeight="semibold">فیلتر بر اساس ویژگی های فردی</Text>
                <VStack mt={6} gap={6} color={"white"} height={'100%'}>
                  <Box
                    bg={"transparent"}
                    p={4}
                    borderWidth="1px"
                    borderColor={"blue.800"}
                    borderRadius="lg"
                    boxShadow="md"
                    minW="100%"
                    flex="1"
                    transition="all 0.2s"
                    _hover={{ boxShadow: "lg" }}
                    height={'100%'}
                  >
                    <Text>salam</Text>
                  </Box>

                </VStack>
              </Box> */}
              <VStack flex={1} align={"stretch"} spacing={4}>
                <HStack w={'100%'} justifyContent={'space-between'} >
                  <Text textAlign={'start'} w={'100%'} mb={3} fontSize={"16px"} fontWeight="semibold">فیلتر ویژگی های دوربین</Text>
                  <Tooltip label='فیلتر سریع'> <IconButton icon={<IoFlashOutline />} onClick={e => handleSetFilter()} /></Tooltip>
                </HStack>

                <VStack w={'100%'} alignItems={'start'}>

                  {(proccess && proccessFilter) && <Text mt={'10px'}>نوع پردازش:</Text>}
                  {(proccess && proccessFilter) && <CheckboxGroup value={filters.is_streaming?.map(String)} onChange={handleChangeStreaming}>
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
                  </CheckboxGroup>}


                  <Text mt={'10px'}>وضعیت برخط بودن:</Text>
                  <CheckboxGroup value={filters.online?.map(String)} onChange={handleChangeOnline}>
                    <Stack spacing={3} direction="column">
                      <Checkbox value={'1'}>
                        آنلاین
                      </Checkbox>
                    </Stack>
                    <Stack spacing={3} direction="column">
                      <Checkbox value={'0'}>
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
                  {fScore && <Text mt={'10px'}>fscore:</Text>}
                  {fScore && <Input type='number' onChange={e => setFilters({ fscore: e.target.value })} value={filters?.fscore} />}
                  {/* <Text mt={'10px'}>surface:</Text>
                  <Input type='number' onChange={e => setFilters({ surface: e.target.value })} value={filters?.surface} /> */}
                  <Select p={1} className="p-1 vazir" color={'white'} onChange={e => setFilters({ leader_group_id: e.target.value })} value={filters.leader_group_id} w={'100%'} mt={'20px'}>
                    <option value={''} style={{ background: '#1d2939' }}>انتخاب گروه</option>
                    {
                      dataGroup?.camera_groups?.map((item) => (
                        <option value={item.id} style={{ background: '#1d2939' }}>{item.label}</option>
                      ))
                    }
                  </Select>
                </VStack>
              </VStack>
            </HStack>
          </TabPanel>

        </TabPanels>
      </Tabs>
    </VStack>

  )
}

export default SubLayout
