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
            <FormControl>
              <HStack>
                <Tooltip label='رفرش'>
                  <IconButton icon={<IoRefresh />} colorScheme='blue' onClick={e => handleCLickRefresh()} />
                </Tooltip>
                <Tooltip label='ریست'>
                  <IconButton icon={<MdOutlineResetTv />} colorScheme='blue' onClick={e => handleClickResetStream()} />
                </Tooltip>
              </HStack>
              <FormLabel fontSize={'15px'}>مود:</FormLabel>
              <RadioGroup as={HStack} w={'100%'} justifyContent={'start'} gap={'20px'} onChange={e => setFilters({ stream: e })} value={filters?.stream}>
                <Radio value={0}>استریم</Radio>
                <Radio value={1}>تصویر</Radio>
              </RadioGroup>
            </FormControl>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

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
