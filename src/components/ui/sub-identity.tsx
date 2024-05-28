import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, IconButton, Select, RadioGroup, Radio, withDefaultSize } from '@chakra-ui/react'
import React, { useEffect } from 'react'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import cityShapefile from "../../shapefiles/shahr.json";



const SubIdentity = ({ setFilter, filter_data, testData, showHealthUi, setTestData }) => {

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    id: withDefault(StringParam, ''),
    national_number: withDefault(StringParam, ''),
    city: withDefault(StringParam, 'all'),
    data: withDefault(StringParam, ''),
    toggle: withDefault(StringParam, 'false'),
    option: withDefault(BooleanParam, 1),
    township: withDefault(StringParam, ''),
    testdata: withDefault(NumberParam, 1)
  })

  useEffect(() => {
    console.log(testData)
  }, [testData])

  function getOstanSet() {
    const ostanSet = {};
    cityShapefile?.features?.map((feature) => {
      ostanSet[feature.properties.Ostan_En] = {
        Ostan_En: feature.properties.Ostan_En,
        Ostan_Fa: feature.properties.Ostan_Fa,
      };
    });
    return ostanSet;
  }

  return (
    <VStack w={'100%'} gap={'20px'}>
      <VStack w={'100%'}>
        <Text>this is fortet</Text>
        {/* <Box textAlign={'right'} display={'flex'} flexDir={'column'} className="text-right flex flex-col " w={'100%'}> */}
        {/* <RadioGroup onChange={e => setFilters({ testdata: e })} value={filters?.testdata.toString()}>
            <Box textAlign={'right'} display={'flex'} flexDir={'column'} border={2} mb={1} className="text-right flex flex-col border-b-2 mb-1" >
              <HStack justifyContent={'space-between'} alignItems={'start'}>
                <Text className="vazir px-2" color={'white'} >
                  دیتا جعلی
                </Text>
                <Radio
                  value={'1'}
                  id="fakeData"
                />
              </HStack>
              <HStack justifyContent={'space-between'}>
                <Text className="vazir px-2" color={'white'} >
                  دیتا واقعی
                </Text>
                <Radio value={'0'} id="orginalData" />
              </HStack>
            </Box>
          </RadioGroup> */}
        {/* <HStack justifyContent={'space-between'}>
            <Text className="vazir px-2" color={'white'}>کلی</Text>
            <input
              checked={filter_data == "All" ? true : false}
              name="health"
              type="radio"
              onChange={(e) => setFilter("All")}
            />
          </HStack>
          <HStack justifyContent={'space-between'}>
            <Text className="vazir px-2" color={'white'}>آسیب کم</Text>
            <input
              checked={filter_data == "Low" ? true : false}
              name="health"
              type="radio"
              onChange={(e) => setFilter("Low")}
            />
          </HStack>
          <HStack justifyContent={'space-between'}>
            <Text className="vazir px-2" color={'white'}>آسیب زیاد</Text>
            <input
              checked={filter_data == "Very" ? true : false}
              name="health"
              type="radio"
              onChange={(e) => setFilter("Very")}
            />
          </HStack>
          <HStack justifyContent={'space-between'}>
            <Text className="vazir px-2" color={'white'}>سالم</Text>
            <input
              checked={filter_data == "Healthy" ? true : false}
              name="health"
              type="radio"
              onChange={(e) => setFilter("Healthy")}
            />
          </HStack> */}
        {/* </Box> */}
        <Box display={'flex'} flexDir={'column'} w={'100%'} textAlign={'right'} className="flex flex-col w-40 text-right">
          <Text fontSize={'medium'} className="font-medium p-2 vazir">فیلتر بر اساس استان</Text>
          <Select p={1} className="p-1 vazir" color={'white'} onChange={e => setFilters({ city: e.target.value })} value={filters?.city}>
            <option value={"all"} style={{ background: '#1d2939' }}>انتخاب استان</option>
            {Object.entries(getOstanSet()).map((entry) => {
              const [key, value] = entry;
              return (
                <option key={key} value={key} style={{ background: '#1d2939' }}>
                  {value.Ostan_En}
                </option>
              );
            })}
          </Select>
        </Box>
      </VStack>
    </VStack>

  )
}

export default SubIdentity
