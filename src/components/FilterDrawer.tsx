import { Button, Drawer, DrawerBody, DrawerCloseButton, DrawerContent, DrawerFooter, DrawerHeader, DrawerOverlay, HStack, Text } from '@chakra-ui/react'
import React from 'react'
import SubLayout from './ui/sub-layout'
import { IoAdd } from 'react-icons/io5'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

const FilterDrawer = ({ isOpen, onClose, title, sidebar, hasFilter = true, size = "xs" }) => {
  return (
    <Drawer
      isOpen={isOpen}
      placement='left'
      onClose={onClose}
      size={size}
    >
      <DrawerOverlay />
      <DrawerContent backgroundColor={'#0F172A'}>
        <DrawerCloseButton />
        <DrawerHeader textColor={'white'} as={HStack} justifyContent={'space-between'}>
          <Text>{title}</Text>
          <IoIosArrowBack fontSize={'20px'} onClick={onClose} cursor={'pointer'} />
        </DrawerHeader>

        <DrawerBody>
          {sidebar}
        </DrawerBody>


      </DrawerContent>
    </Drawer>
  )
}

export default FilterDrawer
