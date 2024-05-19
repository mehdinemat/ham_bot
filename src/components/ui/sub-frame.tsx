import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, Checkbox, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel, Stack, RadioGroup, Radio } from '@chakra-ui/react'
import { color } from 'framer-motion'
import React from 'react'
import { BooleanParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import { DebouncedInput } from '../base/input'

const SubFrame = () => {

  const [filters, setFilters] = useQueryParams({
    gender: withDefault(BooleanParam, false),
    hijab: withDefault(BooleanParam, false),
    detect: withDefault(BooleanParam, false),
    resolution: withDefault(BooleanParam, false),
    findface: withDefault(BooleanParam, false),
    alavi: withDefault(BooleanParam, false),
    option: withDefault(BooleanParam, 1),
    agent_phone_number: withDefault(StringParam, ''),
    name: withDefault(StringParam, ''),
    has_identity: withDefault(BooleanParam, false)

  })

  return (
    <VStack w={'100%'} gap={'20px'}>
      <Text color={'white'} fontSize={'18px'} textAlign={'start'} w={'100%'} _placeholder={{ textColor: 'white' }}>جستجوی پیشرفته</Text>
      <Tabs color={'white'} w={'100%'} variant='unstyled' colorScheme='green' isFitted >
        <TabList gap={'10px'}>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>عامل</Tab>
          <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>جامعه هدف</Tab>
        </TabList>

        <TabPanels >
          <TabPanel px={0}>
            <VStack >
              <Text textAlign={'start'} w={'100%'} mt={'0px'}>جستجو:</Text>
              <Input placeholder='نام و نام خانوادگی عامل' as={DebouncedInput} onChange={e => setFilters({ name: e })} size={'sm'} />
              <Input placeholder='شماره موبایل عامل' as={DebouncedInput} onChange={e => setFilters({ agent_phone_number: e })} size={'sm'} />
              <Input as={DebouncedInput} placeholder='شناسه عامل' onChange={e => setFilters({ id: e })} size={'sm'} />
              <Input as={DebouncedInput} placeholder='کد ملی' onChange={e => setFilters({ national_number: e })} size={'sm'} />
              <Input as={DebouncedInput} placeholder='استان یا شهرستان عامل' onChange={e => setFilters({ city: e })} size={'sm'} />

              <Text textAlign={'start'} w={'100%'} mt={'10px'}>فیلتر کردن بر اساس:</Text>
              <Text textAlign={'start'} w={'100%'} mr={4}>فریم:</Text>
              <VStack w={'100%'} alignItems={'start'} mr={6}>
                <RadioGroup onChange={e => {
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
              </VStack>
              <Text textAlign={'start'} w={'100%'} mr={4}>رزولوشن:</Text>
              <VStack w={'100%'} alignItems={'start'} mr={6}>
                <RadioGroup onChange={e => {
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

              {/* <Text textAlign={'start'} w={'100%'} mt={'20px'}>مرتب سازی براساس:</Text>
              <HStack gap={0} w={'100%'}>
                <Button variant={'outline'} size={'sm'} borderLeftRadius={0} borderLeft={0} backgroundColor={filters?.detect ? 'blue.400' : ''} color={'white'} w={'100%'} h={'29px'} onClick={e => setFilters({ detect: true, page: 1 })}>همه</Button>
                <Button variant={'outline'} size={'sm'} borderRightRadius={0} borderRight={0} backgroundColor={filters?.detect ? '' : 'blue.400'} color={'white'} w={'100%'} h={'29px'} onClick={e => setFilters({ detect: false, page: 1 })}>کاندید</Button>
              </HStack> */}
              {/* <HStack gap={0} w={'100%'}>
                {!filters?.detect && <Button variant={'outline'} size={'sm'} borderLeftRadius={0} borderLeft={0} backgroundColor={filters?.resolution ? '' : 'blue.400'} color={'white'} w={'100%'} h={'29px'} onClick={e => setFilters({ resolution: false, page: 1 })}> عادی</Button>}
                {!filters?.detect && <Button variant={'outline'} size={'sm'} borderRightRadius={0} borderRight={0} backgroundColor={filters?.resolution ? 'blue.400' : ''} color={'white'} w={'100%'} h={'29px'} onClick={e => setFilters({ resolution: true, page: 1 })}> با کیفیت</Button>}
              </HStack> */}
              <VStack w={'100%'} alignItems={'start'}>
                <Text>تشخیص ها:</Text>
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
                <Text>داشتن هویت:</Text>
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
                            <Checkbox isChecked={(filters.alavi && filters?.findface)} onChange={(e) => {
                              if (e.target.checked) { setFilters({ alavi: true, findface: true }) } else {
                                setFilters({ alavi: false, findface: false })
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
                          <Checkbox isChecked={filters?.findface} > </Checkbox>
                          <Text fontSize={'xs'}>دانشگاه شاهرود</Text>
                        </HStack>
                      </AccordionPanel>
                    </AccordionItem>
                  </Accordion>
                </HStack>

              </VStack>

            </VStack>
          </TabPanel>
          <TabPanel>
            <p>two!</p>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </VStack >

  )
}

export default SubFrame
