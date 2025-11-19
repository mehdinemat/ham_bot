import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, Checkbox, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel, Stack, RadioGroup, Radio, Divider, CheckboxIcon } from '@chakra-ui/react'
import { color } from 'framer-motion'
import React from 'react'
import { BooleanParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import { DebouncedInput } from '../base/input'
import SubStreamFilters from './sub-stream-filters'
import CheckboxGroupCard from '../card/checkbox-group-card'

const description = [
  "dataset",
];


const checkBoxDatasSet = [
  {
    cardTitle: "نوع دیتا",
    groupData: description,
    checkboxValue: "description",
  },
]


const SubFrame = ({ multiSubNav, frameFilters, setFrameFilters, UsersList }) => {

  const [filters, setFilters] = useQueryParams({
    gender: withDefault(BooleanParam, true),
    hijab: withDefault(BooleanParam, true),
    detect: withDefault(BooleanParam, false),
    resolution: withDefault(BooleanParam, false),
    findface: withDefault(BooleanParam, true),
    alavi: withDefault(BooleanParam, true),
    option: withDefault(BooleanParam, 1),
    agent_phone_number: withDefault(StringParam, ''),
    name: withDefault(StringParam, ''),
    has_identity: withDefault(BooleanParam, false),
    shahrood: withDefault(BooleanParam, true),
    rokn: withDefault(BooleanParam, true),
    national_number: withDefault(StringParam, ''),
    city: withDefault(StringParam, ''),
    kind: withDefault(StringParam, 'video-offline'),
    online: withDefault(StringParam, 'true'),
    video_id: withDefault(StringParam, ''),
    editor_id: withDefault(StringParam, '0'),
    edited_type: withDefault(StringParam, 'all'),
  })

  return (
    <HStack w={"100%"} gap={6} align={"flex-start"}>
      <VStack flex={"1"} align={"stretch"} gap={"20px"}>
        {/* <Text color={'white'} fontSize={'18px'} textAlign={'start'} w={'100%'} _placeholder={{ textColor: 'white' }}>جستجوی پیشرفته</Text> */}
        <Tabs color={'white'} w={'100%'} variant='unstyled' colorScheme='green' isFitted >
          <TabList gap={'10px'}>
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
                    <SubStreamFilters filters={frameFilters} setFilters={setFrameFilters} UsersList={UsersList} />
                  </Box>
                )}
                <VStack w={'100%'}>
                  <Box border={'1px'} borderRadius={'10px'} borderColor={'blue.800'} w={'100%'} padding={'10px'} >
                    <HStack w={'100%'} alignItems={'center'} justifyContent={'center'}>
                      <Text textAlign={'start'} fontSize={'18px'}>جستجو ویدئو</Text>
                    </HStack>
                    <Divider my={'10px'} />
                    <HStack w={'100%'} alignItems={'start'} >
                      <Input color={'white'} placeholder='شناسه ویدئو...' onChange={e => setFrameFilters({ video_id: e.target.value })} />
                    </HStack>
                  </Box>
                  {/* <Box border={'1px'} borderRadius={'10px'} borderColor={'blue.800'} w={'100%'} padding={'10px'} >
                    <HStack w={'100%'} alignItems={'center'} justifyContent={'center'}>
                      <Text textAlign={'start'} fontSize={'18px'}>فریم</Text>
                    </HStack>
                    <Divider my={'10px'} />
                    <HStack w={'100%'} alignItems={'start'} mr={6}>
                      <RadioGroup as={HStack} onChange={e => {
                        setFilters({ detect: e == 'all' ? 1 : 0, page: 1 })
                      }} value={filters?.detect ? 'all' : 'kandid'}>
                        <HStack>
                          <Radio value='all'></Radio>
                          <Text fontSize={'sm'}>همه</Text>
                        </HStack>
                        <HStack>
                          <Radio value='kandid'></Radio>
                          <Text fontSize={'sm'}>کاندید</Text>
                        </HStack>
                      </RadioGroup>
                    </HStack>
                  </Box> */}
                  {/* <Box border={'1px'} borderRadius={'10px'} borderColor={'blue.800'} w={'100%'} padding={'10px'} >
                    <HStack w={'100%'} alignItems={'center'} justifyContent={'center'}>
                      <Text textAlign={'start'} fontSize={'18px'}>رزولوشن</Text>
                    </HStack>
                    <Divider my={'10px'} />
                    <VStack w={'100%'} alignItems={'start'} mr={6}>
                      <RadioGroup as={HStack} onChange={e => {
                        setFilters({ resolution: e == 'normal' ? 0 : 1, page: 1 })
                      }} value={filters?.resolution ? 'reso' : 'normal'}>
                        <HStack>
                          <Radio value='normal'></Radio>
                          <Text fontSize={'sm'}>عادی</Text>
                        </HStack>
                        <HStack>
                          <Radio value='reso'></Radio>
                          <Text fontSize={'sm'}>با کیفیت</Text>
                        </HStack>
                      </RadioGroup>
                    </VStack>
                  </Box> */}
                  <VStack w={'100%'} alignItems={'start'}>
                    <Box border={'1px'} borderRadius={'10px'} borderColor={'blue.800'} w={'100%'} padding={'10px'} >
                      <HStack w={'100%'} alignItems={'center'} justifyContent={'center'}>
                        <Text textAlign={'start'} fontSize={'18px'}>تشخیص ها</Text>
                      </HStack>
                      <Divider my={'10px'} />
                      <HStack w={'100%'}>
                        <HStack mr={4}>
                          <Checkbox isChecked={filters?.gender} onChange={(e) => {
                            if (e.target.checked) {
                              setFilters({ gender: true })
                            } else {
                              setFilters({ gender: false })
                            }
                          }}  ></Checkbox>
                          <Text fontSize={'xs'}>تشخیص جنسیت</Text>
                        </HStack>
                        <HStack mr={4}>
                          <Checkbox isChecked={filters?.hijab} onChange={(e) => {
                            if (e.target.checked) {
                              setFilters({ hijab: true })
                            } else {
                              setFilters({ hijab: false })
                            }
                          }} ></Checkbox>
                          <Text fontSize={'xs'}>تشخیص نوع حجاب</Text>
                        </HStack>
                      </HStack>
                    </Box>
                    <Box border={'1px'} borderRadius={'10px'} borderColor={'blue.800'} w={'100%'} padding={'10px'} >
                      <HStack w={'100%'} alignItems={'center'} justifyContent={'center'}>
                        <Text textAlign={'start'} fontSize={'18px'}>داشتن هویت</Text>
                      </HStack>
                      <Divider my={'10px'} />
                      <HStack mr={4}>
                        <Checkbox isChecked={filters?.has_identity} onChange={(e) => {
                          if (e.target.checked) {
                            setFilters({ has_identity: true })
                          } else {
                            setFilters({ has_identity: false })
                          }
                        }} ></Checkbox>
                        <Text fontSize={'xs'}>هویت دار</Text>
                      </HStack>

                      <HStack w={'100%'}>
                        <Accordion defaultIndex={[0]} allowMultiple w={'100%'} dir='rtl' border={0}>
                          <AccordionItem borderTop={0} borderBottom={0}>
                            <h2>
                              <AccordionButton px={0} py={0} alignItems={'center'} justifyContent={'center'}>
                                <Box>
                                  <Checkbox isChecked={(filters?.rokn)} onChange={(e) => {
                                    if (e.target.checked) { setFilters({ alavi: true, findface: true, shahrood: true, rokn: true }) } else {
                                      setFilters({ alavi: false, findface: false, shahrood: false, rokn: false })
                                    }
                                  }} ></Checkbox>
                                </Box>
                                <Box as='span' flex='1' textAlign='right' mr={2} fontSize={'xs'} alignItems={'center'}>
                                  تشخیص هویت
                                </Box>
                                <AccordionIcon fontSize={'30px'} />
                              </AccordionButton>
                            </h2>
                            <AccordionPanel pb={4} pt={0} pr={2} as={Stack} gap={2}>
                              <HStack>
                                <Checkbox isChecked={filters?.alavi} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ alavi: true })
                                  } else {
                                    setFilters({ alavi: false })
                                  }
                                }}></Checkbox>
                                <Text fontSize={'xs'}>مدل علوی (دانشگاه شریف)</Text>
                              </HStack>
                              <HStack>
                                <Checkbox isChecked={filters?.findface} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ findface: true })
                                  } else {
                                    setFilters({ findface: false })
                                  }
                                }}> </Checkbox>
                                <Text fontSize={'xs'}>مدل پیدا کردن چهره</Text>
                              </HStack>
                              <HStack>
                                <Checkbox isChecked={filters?.shahrood} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ shahrood: true })
                                  } else {
                                    setFilters({ shahrood: false })
                                  }
                                }}> </Checkbox>
                                <Text fontSize={'xs'}>دانشگاه شاهرود</Text>
                              </HStack>
                              <HStack>
                                <Checkbox isChecked={filters?.rokn} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ rokn: true })
                                  } else {
                                    setFilters({ rokn: false })
                                  }
                                }}> </Checkbox>
                                <Text fontSize={'xs'}>رکن آبادی</Text>
                              </HStack>

                              <Text>برخط بودن:</Text>
                              <HStack mr={4}>
                                <Checkbox isChecked={filters?.kind == 'photo-offline'} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ kind: 'photo-offline' })
                                  } else {
                                    setFilters({ kind: '' })
                                  }
                                }}  ></Checkbox>
                                <Text fontSize={'xs'}>تصویر آفلاین ارسال شده</Text>
                              </HStack>
                              <HStack mr={4}>
                                <Checkbox isChecked={filters?.kind == 'photo-archive'} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ kind: 'photo-archive' })
                                  } else {
                                    setFilters({ kind: '' })
                                  }
                                }}  ></Checkbox>
                                <Text fontSize={'xs'}>تصویر آفلاین آپلود شده</Text>
                              </HStack>
                              <HStack mr={4}>
                                <Checkbox isChecked={filters?.kind == 'video-offline'} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ kind: 'video-offline' })
                                  } else {
                                    setFilters({ kind: '' })
                                  }
                                }} ></Checkbox>
                                <Text fontSize={'xs'}>فیلم آفلاین ارسال شده</Text>
                              </HStack>
                              <HStack mr={4}>
                                <Checkbox isChecked={filters?.kind == 'video-archive'} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ kind: 'video-archive' })
                                  } else {
                                    setFilters({ kind: '' })
                                  }
                                }} ></Checkbox>
                                <Text fontSize={'xs'}>فیلم آفلاین آپلود شده</Text>
                              </HStack>
                              <HStack mr={4}>
                                <Checkbox isChecked={filters?.kind == 'online'} onChange={(e) => {
                                  if (e.target.checked) {
                                    setFilters({ kind: 'online' })
                                  } else {
                                    setFilters({ kind: '' })
                                  }
                                }} ></Checkbox>
                                <Text fontSize={'xs'}>آنلاین</Text>
                              </HStack>
                            </AccordionPanel>
                          </AccordionItem>
                        </Accordion>
                      </HStack>
                    </Box>

                    {checkBoxDatasSet.map((item) => (
                      <CheckboxGroupCard
                        widthBox='100%'
                        key={item.checkboxValue}
                        title={item.checkboxValue}
                        {...item}
                        filters={filters}
                        setFilters={setFilters}
                      />
                    ))}
                  </VStack>
                </VStack>
              </HStack>
            </TabPanel>
            <TabPanel px={0}>
              <VStack >
                <Text textAlign={'start'} w={'100%'} mt={'0px'}>جستجو:</Text>
                <Input placeholder='نام و نام خانوادگی عامل' as={DebouncedInput} onChange={e => setFilters({ name: e })} size={'sm'} />
                <Input placeholder='شماره موبایل عامل' as={DebouncedInput} onChange={e => setFilters({ agent_phone_number: e })} size={'sm'} />
                <Input as={DebouncedInput} placeholder='شناسه عامل' onChange={e => setFilters({ id: e })} size={'sm'} />
                <Input as={DebouncedInput} placeholder='کد ملی' onChange={e => setFilters({ national_number: e })} size={'sm'} />
                <Input as={DebouncedInput} placeholder='استان یا شهرستان عامل' onChange={e => setFilters({ city: e })} size={'sm'} />
              </VStack>
            </TabPanel>
            <TabPanel>
              <p>three!</p>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </VStack>
    </HStack >

  )
}

export default SubFrame
