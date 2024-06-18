import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, IconButton, Select } from '@chakra-ui/react'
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

const SubOd = () => {

  const [filters, setFilters] = useQueryParams({
    name: withDefault(StringParam, ''),
    phone_number: withDefault(StringParam, ''),
    id: withDefault(StringParam, ''),
    national_number: withDefault(StringParam, ''),
    city: withDefault(StringParam, ''),
    data: withDefault(StringParam, ''),
    toggle: withDefault(StringParam, 'false'),
    option: withDefault(BooleanParam, 1),
    township: withDefault(StringParam, '')
  })

  return (
    <VStack w={'100%'} gap={'20px'}>
      <VStack w={'100%'}>
        <Select p={1} w={'100%'} color={'white'} onChange={e => setFilters({ city: e.target.value })} value={filters?.city} className="p-1 vazir w-32">
          <option value={"qom"} style={{ background: '#1d2939' }}>قم</option>
          <option value={"tehran"} style={{ background: '#1d2939' }}>تهران</option>
          <option value={"mashhad"} style={{ background: '#1d2939' }}>مشهد</option>
          <option value={"esfahan"} style={{ background: '#1d2939' }}>اصفهان</option>
          <option value={"babol"} style={{ background: '#1d2939' }}>بابل</option>
          <option value={"shiraz"} style={{ background: '#1d2939' }}>شیراز</option>
          <option value={"qazvin"} style={{ background: '#1d2939' }}>قزوین</option>
          <option value={"zanjan"} style={{ background: '#1d2939' }}>زنجان</option>
          <option value={"oromie"} style={{ background: '#1d2939' }}>ارومیه</option>
          <option value={"kerman"} style={{ background: '#1d2939' }}>کرمان</option>
          <option value={"yazd"} style={{ background: '#1d2939' }}>یزد</option>
          <option value={"hamedan"} style={{ background: '#1d2939' }}>همدان</option>
          <option value={"semnan"} style={{ background: '#1d2939' }}>سمنان</option>
          <option value={"kermanshah"} style={{ background: '#1d2939' }}>کرمانشاه</option>
          <option value={"zahedan"} style={{ background: '#1d2939' }}>زاهدان</option>
          <option value={"ahvaz"} style={{ background: '#1d2939' }}>اهواز</option>
          <option value={"arak"} style={{ background: '#1d2939' }}>اراک</option>
          <option value={"sari"} style={{ background: '#1d2939' }}>ساری</option>
          <option value={"borojerd"} style={{ background: '#1d2939' }}>بروجرد</option>
          <option value={"sabzvar"} style={{ background: '#1d2939' }}>سبزوار</option>
          <option value={"kashan"} style={{ background: '#1d2939' }}>کاشان</option>
          <option value={"rasht"} style={{ background: '#1d2939' }}>رشت</option>
          <option value={"ilam"} style={{ background: '#1d2939' }}>ایلام</option>
          <option value={"shahrkord"} style={{ background: '#1d2939' }}>شهرکرد</option>
          <option value={"khoi"} style={{ background: '#1d2939' }}>خوی</option>
          <option value={"bojnord"} style={{ background: '#1d2939' }}>بجنورد</option>
        </Select>

      </VStack>
    </VStack>

  )
}

export default SubOd
