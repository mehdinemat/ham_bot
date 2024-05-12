import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, Checkbox, Accordion, AccordionItem, AccordionButton, AccordionIcon, AccordionPanel, Stack } from '@chakra-ui/react'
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
    agent_family: withDefault(StringParam, ''),
    has_identity: withDefault(BooleanParam, false)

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
        <Text color={'white'} fontSize={'18px'} textAlign={'start'} w={'100%'} _placeholder={{ textColor: 'white' }}>جستجوی پیشرفته</Text>
        <Tabs color={'white'} w={'100%'} variant='unstyled' colorScheme='green' isFitted >
          <TabList gap={'10px'}>
            <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>عامل</Tab>
            <Tab border={'1px'} h={'35px'} borderRadius={'5px'} _selected={{ borderColor: 'blue.400', color: 'blue.400' }}>جامعه هدف</Tab>
          </TabList>

          <TabPanels >
            <TabPanel px={0}>
              <VStack >
                <Input placeholder='نام و نام خانوادگی عامل' as={DebouncedInput} onChange={e => setFilters({ agent_family: e })} />
                <Input placeholder='شماره موبایل عامل' as={DebouncedInput} onChange={e => setFilters({ agent_phone_number: e })} />
                {/* <Button w={'100%'} style={{ background: "linear-gradient(#2B92F0, #1F6BB1)", color: 'white' }}>اعمال فیلتر</Button> */}

                <Text textAlign={'start'} w={'100%'} mt={'20px'}>مرتب سازی براساس:</Text>
                <HStack gap={0} w={'100%'}>
                  <Button variant={'outline'} size={'sm'} borderLeftRadius={0} borderLeft={0} backgroundColor={filters?.detect ? 'blue.400' : ''} color={'white'} w={'100%'} h={'29px'} onClick={e => setFilters({ detect: true, page: 1 })}>همه</Button>
                  <Button variant={'outline'} size={'sm'} borderRightRadius={0} borderRight={0} backgroundColor={filters?.detect ? '' : 'blue.400'} color={'white'} w={'100%'} h={'29px'} onClick={e => setFilters({ detect: false, page: 1 })}>کاندید</Button>
                </HStack>
                <HStack gap={0} w={'100%'}>
                  {!filters?.detect && <Button variant={'outline'} size={'sm'} borderLeftRadius={0} borderLeft={0} backgroundColor={filters?.resolution ? '' : 'blue.400'} color={'white'} w={'100%'} h={'29px'} onClick={e => setFilters({ resolution: false, page: 1 })}> عادی</Button>}
                  {!filters?.detect && <Button variant={'outline'} size={'sm'} borderRightRadius={0} borderRight={0} backgroundColor={filters?.resolution ? 'blue.400' : ''} color={'white'} w={'100%'} h={'29px'} onClick={e => setFilters({ resolution: true, page: 1 })}> با کیفیت</Button>}
                </HStack>
                <VStack w={'100%'} alignItems={'start'} mt={4}>
                  <HStack>
                    <Checkbox isChecked={filters?.gender} onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ gender: true })
                      } else {
                        setFilters({ gender: false })
                      }
                    }}  ></Checkbox>
                    <Text fontSize={'xs'}>تشخیص جنسیت</Text>
                  </HStack>
                  <HStack>
                    <Checkbox isChecked={filters?.hijab} onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ hijab: true })
                      } else {
                        setFilters({ hijab: false })
                      }
                    }} ></Checkbox>
                    <Text fontSize={'xs'}>تشخیص نوع حجاب</Text>
                  </HStack>
                  <HStack>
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
                              هویت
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
                            <Text fontSize={'xs'}>مدل علوی</Text>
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
