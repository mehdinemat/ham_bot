import { Button, ButtonGroup, HStack, IconButton, Text } from '@chakra-ui/react'
import React from 'react'
import { AiOutlineFilter } from "react-icons/ai";
import { IoMenu, IoMagnet } from 'react-icons/io5';
import { BooleanParam, useQueryParams, withDefault } from 'use-query-params';
import { IoIosArrowForward } from "react-icons/io";
import { FaTable } from "react-icons/fa";

const Headerpages = ({ filterButton, title, filter = true, table = false, openTable=false }) => {
  

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true)
  })

  return (
    <HStack w={'100%'} justifyContent={'space-between'} mb={'10px'}>
      <HStack>
        {
          filters?.menu ? <IconButton icon={<IoIosArrowForward />} fontSize={'20px'} onClick={e => setFilters({ menu: !filters?.menu })} /> : <IconButton icon={<IoMenu />} onClick={e => setFilters({ menu: !filters?.menu })} fontSize={'20px'} />
        }
        <Text fontSize={'24px'}>{title}</Text>
      </HStack>

      <HStack>
        <HStack alignItems={'center'} textAlign={'center'}>
          {
            table && <IconButton icon={<FaTable />} backgroundColor={'#0F172A'} color={'white'} _hover={{ backgroundColor: 'none' }} onClick={openTable} />
          }
          {filter && <Button rightIcon={<AiOutlineFilter fontSize={'20px'} />} variant={'solid'} backgroundColor={'#0F172A'} color={'white'} m={'10px'} fontWeight={'soft'} _hover={{ backgroundColor: 'none' }} onClick={filterButton}>فیلتر و جستجو</Button>}
        </HStack>

      </HStack>
    </HStack>
  )
}

export default Headerpages
