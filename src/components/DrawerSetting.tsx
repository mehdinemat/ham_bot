import { Drawer, DrawerBody, DrawerContent, DrawerHeader, DrawerOverlay, FormControl, FormLabel, HStack, IconButton, Radio, RadioGroup, Tooltip } from '@chakra-ui/react'
import React from 'react'
import { IoRefresh, IoSettingsOutline } from 'react-icons/io5'
import { MdOutlineResetTv } from 'react-icons/md'

const DrawerSetting = ({ isOpen, onClose, onOpen, setFilters, filters, handleCLickRefresh, handleClickResetStream }) => {
  return (
    <div>
      <Drawer
        isOpen={isOpen}
        placement='left'
        onClose={onClose}
        size="sm"
      >
        <DrawerOverlay />
        <DrawerContent>
          <IconButton
            aria-label="Open Menu"
            icon={<IoSettingsOutline />}
            onClick={isOpen ? onClose : onOpen}
            position="fixed"
            left={isOpen ? "390px" : "0"}
            top="20px"
            zIndex="overlay"
            backgroundColor={'white'}
            borderLeftRadius={0}
          />

          <DrawerHeader>تنظیمات</DrawerHeader>
          <DrawerBody>
            {/* Your content here */}
        
          </DrawerBody>
        </DrawerContent>
      </Drawer>


    </div>
  )
}

export default DrawerSetting
