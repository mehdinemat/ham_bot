import { Box, HStack, Text, Tabs, TabList, TabPanels, Tab, TabPanel, VStack, Input, Button, IconButton, Checkbox, RadioGroup, Radio, UnorderedList } from '@chakra-ui/react'
import { color } from 'framer-motion'
import React from 'react'
import { BooleanParam, NumberParam, StringParam, useQueryParams, withDefault } from 'use-query-params'
import { DebouncedInput } from '../../components/base/input'
import { IoRefresh } from "react-icons/io5";
import { MdOutlineVideoCameraFront } from "react-icons/md";

const SubLayout = ({ data, setFilters, filters }) => {


  return (
    <VStack w={'100%'} gap={'20px'}>
      <Input placeholder='جست و جو...' />
      <UnorderedList display={'flex'} alignItems={'start'} w={'100%'} flexDirection={'column'} styleType="''" margin={0} gap={2}>
        {
          data?.map((item) => (
            <HStack>
              <Checkbox isChecked={filters?.camera_selected == item?.id} onChange={e => {
                if (e.target.checked) {
                  setFilters({ camera_selected: item?.id })
                } else {
                  setFilters({ camera_selected: undefined })
                }
              }}></Checkbox>
              <Text color={'white'}>{item?.name_1}</Text>
              <MdOutlineVideoCameraFront color='white' />
            </HStack>
          ))
        }
      </UnorderedList>
    </VStack>

  )
}

export default SubLayout
