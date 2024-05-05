import { Drawer, DrawerBody, DrawerContent, DrawerHeader, DrawerOverlay, FormControl, FormLabel, HStack, IconButton, Radio, RadioGroup } from '@chakra-ui/react'
import React from 'react'
import { IoSettingsOutline } from 'react-icons/io5'

const DrawerSetting = ({ isOpen, onClose, onOpen, setFilters, filters }) => {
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
            <FormControl>
              <FormLabel fontSize={'15px'}>مود:</FormLabel>
              <RadioGroup as={HStack} w={'100%'} justifyContent={'start'} gap={'20px'} onChange={e => setFilters({ stream: e })} value={filters?.stream}>
                <Radio value={0}>استریم</Radio>
                <Radio value={1}>تصویر</Radio>
              </RadioGroup>
            </FormControl>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* The button is only shown when the drawer is closed to enable opening the drawer */}
      {!isOpen && (
        <IconButton
          aria-label="Open Menu"
          icon={<IoSettingsOutline />}
          onClick={onOpen}
          position="fixed"
          left="0"
          top="20px"
          zIndex="overlay"
          borderLeftRadius={0}
        />
      )}
    </div>
  )
}

export default DrawerSetting
