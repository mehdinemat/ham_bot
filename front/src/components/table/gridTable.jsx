import React, { useEffect, useState } from "react";
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Text,
  Center,
  Menu,
  MenuItem,
  MenuList,
  useDisclosure,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Button,
  VStack,
  FormControl,
  FormLabel,
  Input,
  useOutsideClick,
  useToast,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TableContainer,
  Table,
  TableCaption,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Card,
  HStack
} from "@chakra-ui/react";
import { IoAdd, IoPencil, IoTrash } from "react-icons/io5";
import useSWR from "swr";
import { useForm } from "react-hook-form";
import useSWRMutation from "swr/mutation";
import { getApi } from "../lib/api";

const postRequest = (url, { arg }) => {
  const api = getApi()
  return api.post(url, arg)
}

const patchRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi()
  return api.patch(url + id, data)
}

const deleteRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi()
  return api.delete(url + id)
}

export default function Home() {

  const toast = useToast()

  const [editSelected, setEditSelected] = useState('')

  const { data: dataTable, isLoading, mutate: mutateTable } = useSWR(`/v2/settings/sms_setting_class_label`)
  const { data: dataMenu, isLoading: isLoadingMenu, mutate: mutateMenu } = useSWR(`/v2/settings/sms_setting_label`)
  const { data: dataClass, isLoading: isLoadingClass, mutate: mutateClass } = useSWR(`/v2/settings/sms_setting_class`)

  const { trigger: triggerAddClass, isLoading: isLoadingUpdate, isMutating: isMutatingClass } = useSWRMutation(`/v2/settings/sms_setting_class`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onCloseAdd()
      mutateMenu()
      mutateTable()
      onClose()
    }
  })

  const { trigger: triggerUpdateLabel, isLoading: isLoadingUpdateLabel, isMutating: isMutatingUpdateLabel } = useSWRMutation(`/v2/settings/sms_setting_class_label/`, patchRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onCloseAdd()
      mutateMenu()
      mutateTable()
      onClose()
    }
  })
  const { trigger: triggerUpdateClass, isLoading: isLoadingUpdateClass, isMutating: isMutatingUpdateClass } = useSWRMutation(`/v2/settings/sms_setting_class/`, patchRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onCloseAdd()
      mutateMenu()
      mutateTable()
      onClose()
    }
  })
  const { trigger: triggerRemoveClass, isLoading: isLoadingRemoveClass, isMutating: isMutatingRemoveClass } = useSWRMutation(`/v2/settings/sms_setting_class/`, deleteRequest, {
    onSuccess: () => {
      toast({
        title: 'موفقیت',
        description: "عملیات با موفقیت انجام شد.",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
      onCloseAdd()
      mutateMenu()
      mutateTable()
      onCloseRemove()
    }
  })

  const { isOpen: isOpenAdd, onOpen: onOpenAdd, onClose: onCloseAdd } = useDisclosure()

  const menuRef = React.useRef();

  const headerCols = dataTable?.[0].map(cell => cell.class2);
  const sidebarRows = dataTable?.map(row => row[0].class1);

  // Context Menu Position + Cell Data
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });
  const [activeCell, setActiveCell] = useState(null);

  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isOpenRemove, onOpen: onOpenRemove, onClose: onCloseRemove } = useDisclosure();

  const { register, setValue, getValues, handleSubmit, reset } = useForm()

  const handleRightClick = (event, cell) => {
    event.preventDefault(); // stop browser menu

    setActiveCell(cell);
    setMenuPos({ x: event.clientX, y: event.clientY });
    onOpen();
  };

  React.useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose(); // closes the menu
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleAddSmsClass = (e) => {
    triggerAddClass(e)
  }

  const handleUpdateSmsClass = (e) => {
    triggerUpdateClass({ ...e, id: editSelected?.id })
  }

  useEffect(() => {
    if (!isOpenAdd) {
      reset()
    }
  }, [isOpenAdd])

  const handleUpdateLabel = (label_id) => {
    triggerUpdateLabel({ label_id, id: activeCell?.id })
  }

  const handleRemoveClass = (item) => {
    onOpenRemove()
    setEditSelected(item)
  }

  const handleRemove = () => {
    triggerRemoveClass({ id: editSelected?.id })
  }

  const handleEditClass = (item) => {
    setEditSelected(item)
    setValue("name", item?.name)
    setValue("short_name", item?.short_name)
    setValue("dataset_name", item?.dataset_name)
    onOpenAdd()
  }

  useEffect(() => {
    if (!isOpenAdd) {
      reset()
    }
  }, [isOpenAdd])

  useEffect(() => {
    if (!isOpenRemove) {
      setEditSelected('')
    }
  }, [isOpenRemove])

  return (
    <>
      <Tabs w={'100%'}>
        <TabList>
          <Tab>نمایش</Tab>
          <Tab>ویرایش</Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            <Flex justify="center" p="20px" w="100%">
              <Grid
                templateColumns={`150px repeat(${headerCols?.length}, 1fr)`}
                templateRows={`60px repeat(${sidebarRows?.length}, 70px)`}
                gap={0}
                w="100%"
              >
                {/* Empty corner */}
                <GridItem border="1px solid #ccc" bg="white" as={Center} >
                  <IconButton icon={<IoAdd size={'25px'} />} colorScheme="gray" onClick={onOpenAdd} />
                </GridItem>

                {/* Header */}
                {headerCols?.map((col, i) => (
                  <GridItem
                    key={i}
                    border="1px solid #ccc"
                    bg="white"
                    as={Center}
                    fontWeight="bold"
                    position="sticky"
                    top={0}
                    zIndex={10}
                    fontSize={'12px'}
                  >
                    {col}
                  </GridItem>
                ))}

                {/* Rows */}
                {dataTable?.map((row, rowIndex) => (
                  <>
                    <GridItem
                      key={`row-${rowIndex}`}
                      border="0.1px solid #ccc"
                      bg="gray.200"
                      as={Center}
                      fontWeight="bold"
                      fontSize={'12px'}
                    >
                      {sidebarRows[rowIndex]}
                    </GridItem>
                    {row?.map((cell, colIndex) => (
                      <GridItem
                        key={`cell-${rowIndex}-${colIndex}`}
                        border="0.2px solid gray"
                        p="4"
                        bg={`#${cell.color}`}
                        onContextMenu={(e) => handleRightClick(e, cell)}
                        cursor="pointer"
                        borderRadius={'5px'}
                        shadow={'sm'}
                      >

                        <Text fontSize="lg" fontWeight="normal" color={'white'}>
                          {cell.label}
                        </Text>
                      </GridItem>
                    ))}
                  </>
                ))}
              </Grid>
            </Flex>

            {isOpen && (
              <Box
                ref={menuRef}
                position="fixed"
                top={menuPos.y - 140}
                left={menuPos.x }
                zIndex={1000}
                bg="white"
                boxShadow="lg"
                borderRadius="md"
                border="1px solid #ccc"
              >
                <Menu isOpen >
                  <MenuList>
                    {dataMenu?.data?.map((it) => (
                      <MenuItem
                        key={it.title}
                        onClick={() => { handleUpdateLabel(it?.id) }}
                      >
                        <Box
                          w="20px"
                          h="20px"
                          bgColor={`#${it?.color}`}
                          borderRadius="3px"
                          shadow="sm"
                          border="1px"
                          borderColor="gray"
                          ml="10px"
                        />
                        <Text>{it?.title}</Text>
                      </MenuItem>
                    ))}
                  </MenuList>
                </Menu>
              </Box>
            )}

          </TabPanel>
          <TabPanel>
            <TableContainer as={Card}>
              <Table variant='simple'>
                <Thead>
                  <Tr>
                    <Th>نام کلاس</Th>
                    <Th>نام مختصر</Th>
                    <Th ></Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {
                    dataClass?.data?.map((item) => (
                      <Tr>
                        <Td>{item?.name}</Td>
                        <Td>{item?.short_name}</Td>
                        <Td >
                          <HStack>
                            <IconButton icon={<IoPencil />} onClick={e => handleEditClass(item)} />
                            <IconButton icon={<IoTrash />} onClick={e => handleRemoveClass(item)} />
                          </HStack>
                        </Td>
                      </Tr>
                    ))
                  }
                </Tbody>
              </Table>
            </TableContainer>

          </TabPanel>
        </TabPanels>
      </Tabs>

      <Modal isOpen={isOpenAdd} onClose={onCloseAdd}>
        <ModalOverlay />
        <ModalContent as={'form'} onSubmit={handleSubmit(editSelected ? handleUpdateSmsClass : handleAddSmsClass)}>
          <ModalHeader>معضل</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack>
              <FormControl>
                <FormLabel>نام کلاس:</FormLabel>
                <Input {...register('name')} />
              </FormControl>
              <FormControl>
                <FormLabel>نام مختصر:</FormLabel>
                <Input {...register('short_name')} />
              </FormControl>
              <FormControl>
                <FormLabel>نام فیلد:</FormLabel>
                <Input {...register('dataset_name')} />
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant='ghost' ml={3} onClick={onCloseAdd}>
              بستن
            </Button>
            <Button colorScheme='blue' type="submit" isLoading={isMutatingClass}>ثبت</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenRemove} onClose={onCloseRemove}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>حذف</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text>آیا از حذف کلاس {editSelected?.item?.name} مطمئن هستید؟</Text>
          </ModalBody>

          <ModalFooter>
            <Button variant='ghost' mr={3} onClick={onCloseRemove}>
              بستن
            </Button>
            <Button colorScheme='red' onClick={e => handleRemove()}>حذف</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
