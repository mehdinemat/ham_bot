import { Button, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerFooter, DrawerHeader, DrawerOverlay, HStack, Text } from '@chakra-ui/react'
import React from 'react'
import SubLayout from './ui/sub-layout'
import { IoAdd } from 'react-icons/io5'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

const FilterDrawer = ({ isOpen, onClose, title , sidebar }) => {
  return (
    <Drawer
      isOpen={isOpen}
      placement='left'
      onClose={onClose}
    >
      <DrawerOverlay />
      <DrawerContent backgroundColor={'#0F172A'}>
        <DrawerCloseButton />
        <DrawerHeader textColor={'white'} as={HStack} justifyContent={'space-between'}>
          <IoIosArrowBack fontSize={'20px'} onClick={onClose} cursor={'pointer'}/>
          <Text>{title}</Text>
        </DrawerHeader>

        <DrawerBody>
         {sidebar}
        </DrawerBody>

       
      </DrawerContent>
    </Drawer>
  )
}

export default FilterDrawer
