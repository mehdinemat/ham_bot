import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, IconButton, Select, RadioGroup, Radio } from '@chakra-ui/react'
import { color } from 'framer-motion'
import React from 'react'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import { DebouncedInput } from '../../components/base/input'
import { IoRefresh } from "react-icons/io5";

const city = [
  {
    name: 'فارس', id: 'fars', township: [
      { id: 'shiraz', name: 'شیراز' },
    ]
  },
  {
    name: 'تهران', id: 'tehran', township: [
      { name: 'تهران', id: 'tehran' },
      { name: 'شهریار' },
      { name: 'اسلامشهر' },
      { name: 'بهارستان' },
      { name: 'پردیس' },
    ]
  },
  {
    name: 'سمنان', id: 'semnan', township: [
      { name: 'سمنان', id: 'semnan' },
      { name: 'شاهرود' },
      { name: 'گرمسار' },
    ]
  },
  {
    name: 'قم', id: 'qom', township: [
      { name: 'قم', id: 'qom' },
      { name: 'جعفریه' },
      { name: 'کهک' },
    ]
  },
  {
    name: 'خراسان رضوی', id: 'razavi', township: [
      { name: 'مشهد', id: 'mashhad' },
      { name: 'قوچان' },
      { name: 'تربت جام' },
      { name: 'نیشابور' },
    ]
  },
]

const SubMap = () => {

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    id: withDefault(StringParam, ''),
    national_number: withDefault(StringParam, ''),
    city: withDefault(StringParam, ''),
    data: withDefault(StringParam, ''),
    toggle: withDefault(StringParam, 'false'),
    option: withDefault(BooleanParam, 1),
    township: withDefault(StringParam, ''),
    online: withDefault(StringParam, 'all')
  })

  return (
    <VStack w={'100%'} gap={'20px'}>

      <VStack w={'100%'}>
        <Button w={'100%'}>تمام ایران</Button>
        <Select color={'white'} onChange={e => setFilters({ city: e.target.value, township: undefined })}>
          <option style={{ background: '#1d2939' }}>به تفکیک استان</option>
          {
            city?.map((item) => (
              <option style={{ background: '#1d2939' }} value={item?.id}>{item?.name}</option>
            ))
          }
        </Select>
        <Select color={'white'} onChange={e => setFilters({ township: e.target.value })}>
          <option style={{ background: '#1d2939' }}>به تفکیک شهر</option>
          {
            city?.find((item) => (item?.id == filters?.city))?.township?.map((val) => (
              <option style={{ background: '#1d2939' }} value={val?.id}>{val?.name}</option>
            ))
          }
          {/* <option style={{ background: '#1d2939' }}>فارس</option>
                <option style={{ background: '#1d2939' }}>تهران</option>
                <option style={{ background: '#1d2939' }}>سمنان</option>
                <option style={{ background: '#1d2939' }}>قم</option>
                <option style={{ background: '#1d2939' }}>خراسان رضوی</option> */}
        </Select>
        <VStack w={'100%'} alignItems={'start'}>
          <Text color={'white'}>وضعیت:</Text>
          <RadioGroup as={VStack} color={'white'} pr={4} onChange={e => setFilters({ online: e })} value={filters?.online}>
            <Radio w={'100%'} value='all'>همه</Radio>
            <Radio w={'100%'} value='online'>آنلاین</Radio>
            <Radio w={'100%'} value='ofline'>آفلاین</Radio>
          </RadioGroup>
        </VStack>
        {/* <Select value={filters?.online} color={'white'} onChange={e => setFilters({ online: e.target.value })}>
          <option value={'all'} style={{ background: '#1d2939' }}>وضعیت</option>
          <option value={'online'} style={{ background: '#1d2939' }}>آنلاین</option>
          <option value={'ofline'} style={{ background: '#1d2939' }}>آفلاین</option>
        </Select> */}
        {/* <Input as={DebouncedInput} placeholder='نام و نام خانوادگی عامل' onChange={e => setFilters({ name: e })} />
              <Input as={DebouncedInput} placeholder='شماره موبایل عامل' onChange={e => setFilters({ phone_number: e })} />
              <Input as={DebouncedInput} placeholder='شناسه عامل' onChange={e => setFilters({ id: e })} />
              <Input as={DebouncedInput} placeholder='کد ملی' onChange={e => setFilters({ national_number: e })} />
              <Input as={DebouncedInput} placeholder='استان یا شهرستان عامل' onChange={e => setFilters({ city: e })} />
              <Input as={DebouncedInput} placeholder='فیلتر تاریخ' onChange={e => setFilters({ data: e })} /> */}

      </VStack>

    </VStack>

  )
}

export default SubMap
