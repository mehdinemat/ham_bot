import React, { useEffect, useState } from "react";
import {
  Box,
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
  useToast,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TableContainer,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Card,
  HStack,
} from "@chakra-ui/react";
import {
  IoAdd,
  IoCloudDownloadOutline,
  IoPencil,
  IoTrash,
} from "react-icons/io5";
import useSWR from "swr";
import { useForm } from "react-hook-form";
import useSWRMutation from "swr/mutation";
import { getApi } from "../lib/api";
import ThreshHoldRow from "./ThreshHoldRow";
import { NumberParam, useQueryParams, withDefault } from "use-query-params";
import Generals from './../../pages/generals/index';

const dictMenu = {
  غ: "غیرممکن",
  بپ: "بدون پیامک",
  پ: "ارسال پیامک",
  پ2: "ارسال پیامک با اولویت 2",
  پ1: "ارسال پیامک با اولویت 1",
  ا: "محل اختلاف",
};

const postRequest = (url, { arg }) => {
  const api = getApi();
  return api.post(url, arg);
};

const patchRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi();
  return api.patch(url + id, data);
};

const deleteRequest = (url, { arg: { id } }) => {
  const api = getApi();
  return api.delete(url + id);
};

export default function Home() {
  const toast = useToast();

  const [filters, setFilters] = useQueryParams({
    tab: withDefault(NumberParam, 0),
  });

  const [editSelected, setEditSelected] = useState("");

  const { data: dataTable, mutate: mutateTable } = useSWR(
    `/v2/settings/sms_setting_class_label?hijab_label=${
      filters?.tab == 1 ? "semi_nude" : "nude"
    }`
  );

  // const {
  //   data: dataTableFile,
  //   isLoading: isLoadingFile,
  //   mutate: mtuateTableFile,
  // } = useSWR(`/v2/settings/sms_setting_class_label?is_file=true`);

  const { data: dataMenu, mutate: mutateMenu } = useSWR(
    `/v2/settings/sms_setting_label`
  );

  const { data: dataClass, mutate: mutateClass } = useSWR(
    `/v2/settings/sms_setting_class`
  );

  const { data: threshholdData, mutate: mutateThreshholdData } = useSWR(
    "/v2/settings/threshhold_setting"
  );

  const { trigger: triggerAddClass, isMutating: isMutatingClass } =
    useSWRMutation(`/v2/settings/sms_setting_class`, postRequest, {
      onSuccess: () => {
        toast({
          title: "موفقیت",
          description: "عملیات با موفقیت انجام شد.",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        onCloseAdd();
        mutateMenu();
        mutateTable();
        mutateClass();
        onClose();
      },
    });

  const { trigger: triggerUpdateLabel } = useSWRMutation(
    `/v2/settings/sms_setting_class_label/`,
    patchRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفقیت",
          description: "عملیات با موفقیت انجام شد.",
          status: "success",
          duration: 2000,
          isClosable: true,
          position: "bottom-right",
        });
        onCloseAdd();
        mutateMenu();
        mutateTable();
        onClose();
      },
    }
  );
  const { trigger: triggerUpdateClass } = useSWRMutation(
    `/v2/settings/sms_setting_class/`,
    patchRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفقیت",
          description: "عملیات با موفقیت انجام شد.",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        onCloseAdd();
        mutateMenu();
        mutateTable();
        mutateClass();
        onClose();
      },
    }
  );
  const { trigger: triggerRemoveClass } = useSWRMutation(
    `/v2/settings/sms_setting_class/`,
    deleteRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفقیت",
          description: "عملیات با موفقیت انجام شد.",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        onCloseAdd();
        mutateMenu();
        mutateTable();
        mutateClass();
        onCloseRemove();
      },
    }
  );

  const {
    isOpen: isOpenAdd,
    onOpen: onOpenAdd,
    onClose: onCloseAdd,
  } = useDisclosure();

  const menuRef = React.useRef();

  const headerCols = dataTable?.[0].map((cell) => cell.class2);
  const sidebarRows = dataTable?.map((row) => row[0].class1);

  // Context Menu Position + Cell Data
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });
  const [activeCell, setActiveCell] = useState(null);

  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isOpenRemove,
    onOpen: onOpenRemove,
    onClose: onCloseRemove,
  } = useDisclosure();

  const { register, setValue, handleSubmit, reset } = useForm();

  const handleRightClick = (event, cell) => {
    event.preventDefault(); // stop browser menu

    setActiveCell(cell);
    setMenuPos({ x: event.clientX, y: event.clientY });
    onOpen();
  };

  React.useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        // onClose(); // closes the menu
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
    triggerAddClass(e);
  };

  const handleUpdateSmsClass = (e) => {
    triggerUpdateClass({ ...e, id: editSelected?.id });
  };

  useEffect(() => {
    if (!isOpenAdd) {
      reset();
    }
  }, [isOpenAdd]);

  const handleUpdateLabel = (label_id) => {
    console.log(label_id, activeCell?.id);
    triggerUpdateLabel({ label_id, id: activeCell?.id });
  };

  const handleRemoveClass = (item) => {
    onOpenRemove();
    setEditSelected(item);
  };

  const handleRemove = () => {
    triggerRemoveClass({ id: editSelected?.id });
  };

  const handleEditClass = (item) => {
    setEditSelected(item);
    setValue("name", item?.name);
    setValue("short_name", item?.short_name);
    setValue("dataset_name", item?.dataset_name);
    setValue("sort", item?.sort);
    onOpenAdd();
  };

  useEffect(() => {
    if (!isOpenAdd) {
      reset();
      setEditSelected("");
    }
  }, [isOpenAdd]);

  useEffect(() => {
    if (!isOpenRemove) {
      setEditSelected("");
    }
  }, [isOpenRemove]);

  async function downloadExcel() {
    const token = localStorage.getItem("tokencameratracker");
    const res = await fetch(
      "https://api.d.aiengines.ir/camera_backend/v2/settings/sms_setting_class_label?is_file=true",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`, // ← ADD TOKEN HERE
        },
      }
    );

    if (!res.ok) {
      console.error("Failed to download file");
      return;
    }

    // Convert response to Blob
    const blob = await res.blob();

    // Extract filename from header
    const disposition = res.headers.get("content-disposition");
    let fileName = "download.xlsx";
    if (disposition && disposition.includes("filename=")) {
      fileName = disposition.split("filename=")[1].replace(/"/g, "");
    }

    // Create download URL
    const url = window.URL.createObjectURL(blob);

    // Create temporary link
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);

    // Trigger download
    link.click();

    // Cleanup
    link.remove();
    window.URL.revokeObjectURL(url);
  }

  return (
    <>
      <Tabs
        w={"100%"}
        mt={"20px"}
        onChange={(e) => setFilters({ tab: e })}
        index={filters.tab}
      >
        <TabList>
          <HStack w={"100%"} justifyContent={"start"}>
            <HStack>
              <Tab>نمایش کلاس ها (بی حجاب)</Tab>
              <Tab>نمایش کلاس ها (حجاب ناقص)</Tab>
              <Tab>مدیریت کلاس ها</Tab>
              <Tab>تنظیمات threshhold</Tab>
              <Tab>تنظیمات دیگر</Tab>
            </HStack>
          </HStack>
        </TabList>

        <TabPanels>
          <TabPanel as={VStack} alignItems={"start"} px={0}>
            <HStack
              w={"100%"}
              alignItems={"end"}
              justifyContent={"space-between"}
            >
              <Text index={filters.tab} fontWeight={"bold"}>
                حالت پیش فرض : زن_بی حجابی_سن از 18 تا 65
              </Text>
              <Button
                onClick={() => downloadExcel()}
                bgColor={"#0F172A"}
                color={"white"}
                rightIcon={<IoCloudDownloadOutline />}
              >
                دانلود فایل
              </Button>
            </HStack>
            <Box
              w={"100%"}
              maxW={"calc(100vw - 298px)"}
              maxH={"calc(100vh - 127px)"}
              overflowX={"auto"}
              overflowY={"auto"}
              sx={{
                "::-webkit-scrollbar": {
                  width: "10px",
                  height: "10px",
                },
              }}
            >
              <Grid
                templateColumns={`150px repeat(${headerCols?.length}, 1fr)`}
                templateRows={`60px repeat(${sidebarRows?.length}, 70px)`}
                gap={0}
                minW="max-content"
              >
                {/* Empty corner */}
                <GridItem border="1px solid #ccc" bg="white" as={Center}>
                  <IconButton
                    icon={<IoAdd size={"25px"} />}
                    colorScheme="gray"
                    onClick={onOpenAdd}
                  />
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
                    fontSize={"12px"}
                  >
                    {col}
                  </GridItem>
                ))}

                {/* Rows */}
                {dataTable?.map((row, rowIndex) => (
                  <>
                    <GridItem
                      key={`row-${rowIndex}`}
                      border="1px solid #ccc"
                      bg="gray.200" // اجباری برای sticky
                      as={Center}
                      fontWeight="bold"
                      fontSize="12px"
                      position="sticky"
                      right="0px" // معادل top برای هدر
                      zIndex={11} // بالاتر از سلول‌ها، پایین‌تر از هدر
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
                        borderRadius={"5px"}
                        shadow={"sm"}
                      >
                        <Text fontSize="lg" fontWeight="normal" color={"white"}>
                          {cell.label}
                        </Text>
                      </GridItem>
                    ))}
                  </>
                ))}
              </Grid>
            </Box>

            {isOpen && (
              <Box
                ref={menuRef}
                position="fixed"
                top={menuPos.y - 140}
                left={menuPos.x}
                zIndex={1000}
                bg="white"
                boxShadow="lg"
                borderRadius="md"
                border="1px solid #ccc"
              >
                <Menu isOpen>
                  <MenuList>
                    {dataMenu?.data?.map((it) => (
                      <MenuItem
                        key={it.title}
                        onClick={() => {
                          handleUpdateLabel(it?.id);
                        }}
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
                        <Text>{dictMenu?.[it?.title]}</Text>
                      </MenuItem>
                    ))}
                  </MenuList>
                </Menu>
              </Box>
            )}
          </TabPanel>

          <TabPanel as={VStack} alignItems={"start"} px={0}>
            <HStack
              w={"100%"}
              alignItems={"end"}
              justifyContent={"space-between"}
            >
              <Text fontWeight={"bold"}>
                حالت پیش فرض : زن_حجاب ناقص_سن از 18 تا 65
              </Text>
              <Button
                onClick={() => downloadExcel()}
                bgColor={"#0F172A"}
                color={"white"}
                rightIcon={<IoCloudDownloadOutline />}
              >
                دانلود فایل
              </Button>
            </HStack>
            <Box
              w={"100%"}
              maxW={"calc(100vw - 298px)"}
              maxH={"calc(100vh - 127px)"}
              overflowX={"auto"}
              overflowY={"auto"}
              sx={{
                "::-webkit-scrollbar": {
                  width: "10px",
                  height: "10px",
                },
              }}
            >
              <Grid
                templateColumns={`150px repeat(${headerCols?.length}, 1fr)`}
                templateRows={`60px repeat(${sidebarRows?.length}, 70px)`}
                gap={0}
                minW="max-content"
              >
                {/* Empty corner */}
                <GridItem border="1px solid #ccc" bg="white" as={Center}>
                  <IconButton
                    icon={<IoAdd size={"25px"} />}
                    colorScheme="gray"
                    onClick={onOpenAdd}
                  />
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
                    fontSize={"12px"}
                  >
                    {col}
                  </GridItem>
                ))}

                {/* Rows */}
                {dataTable?.map((row, rowIndex) => (
                  <>
                    <GridItem
                      key={`row-${rowIndex}`}
                      border="1px solid #ccc"
                      bg="gray.200" // اجباری برای sticky
                      as={Center}
                      fontWeight="bold"
                      fontSize="12px"
                      position="sticky"
                      right="0px" // معادل top برای هدر
                      zIndex={11} // بالاتر از سلول‌ها، پایین‌تر از هدر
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
                        borderRadius={"5px"}
                        shadow={"sm"}
                      >
                        <Text fontSize="lg" fontWeight="normal" color={"white"}>
                          {cell.label}
                        </Text>
                      </GridItem>
                    ))}
                  </>
                ))}
              </Grid>
            </Box>

            {isOpen && (
              <Box
                ref={menuRef}
                position="fixed"
                top={menuPos.y - 140}
                left={menuPos.x}
                zIndex={1000}
                bg="white"
                boxShadow="lg"
                borderRadius="md"
                border="1px solid #ccc"
              >
                <Menu isOpen>
                  <MenuList>
                    {dataMenu?.data?.map((it) => (
                      <MenuItem
                        key={it.title}
                        onClick={() => {
                          handleUpdateLabel(it?.id);
                        }}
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
                        <Text>{dictMenu?.[it?.title]}</Text>
                      </MenuItem>
                    ))}
                  </MenuList>
                </Menu>
              </Box>
            )}
          </TabPanel>

          <TabPanel>
            <VStack w={"100%"} alignItems={"end"} gap={3}>
              <Button colorScheme="blue" onClick={onOpenAdd}>
                افزودن کلاس جدید
              </Button>
              <TableContainer as={Card} w={"100%"}>
                <Table variant="simple">
                  <Thead>
                    <Tr>
                      <Th>نام کلاس</Th>
                      <Th>نام مختصر</Th>
                      <Th>سورت</Th>
                      <Th></Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {dataClass?.data?.map((item) => (
                      <Tr key={item?.id}>
                        <Td>{item?.name}</Td>
                        <Td>{item?.short_name}</Td>
                        <Td>{item?.sort}</Td>
                        <Td>
                          <HStack>
                            <IconButton
                              icon={<IoPencil />}
                              onClick={() => handleEditClass(item)}
                            />
                            <IconButton
                              icon={<IoTrash />}
                              onClick={() => handleRemoveClass(item)}
                            />
                          </HStack>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
            </VStack>
          </TabPanel>

          <TabPanel>
            <TableContainer as={Card}>
              <Table variant="unstyled" size="md" tableLayout="fixed">
                <Thead bg="gray.200" _dark={{ bg: "gray.700" }}>
                  <Tr borderBottom={"1px solid"} borderBottomColor="gray.200">
                    <Th w={"100px"}>ردیف</Th>
                    <Th>عنوان</Th>
                    <Th>مقدار</Th>
                    <Th></Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {threshholdData?.data?.map((item, index) => (
                    <ThreshHoldRow
                      key={item?.id}
                      item={item}
                      index={index}
                      threshholdData={threshholdData}
                      mutateThreshholdData={mutateThreshholdData}
                    />
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          </TabPanel>
          <TabPanel>
            <Generals />
          </TabPanel>
        </TabPanels>
      </Tabs>

      <Modal isOpen={isOpenAdd} onClose={onCloseAdd}>
        <ModalOverlay />
        <ModalContent
          as={"form"}
          onSubmit={handleSubmit(
            editSelected ? handleUpdateSmsClass : handleAddSmsClass
          )}
        >
          <ModalHeader>معضل</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack>
              <FormControl>
                <FormLabel>نام کلاس:</FormLabel>
                <Input {...register("name")} />
              </FormControl>
              <FormControl>
                <FormLabel>نام مختصر:</FormLabel>
                <Input {...register("short_name")} />
              </FormControl>
              <FormControl>
                <FormLabel>نام فیلد:</FormLabel>
                <Input {...register("dataset_name")} />
              </FormControl>
              {editSelected && (
                <FormControl>
                  <FormLabel>سورت:</FormLabel>
                  <Input {...register("sort")} />
                </FormControl>
              )}
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" ml={3} onClick={onCloseAdd}>
              بستن
            </Button>
            <Button
              colorScheme="blue"
              type="submit"
              isLoading={isMutatingClass}
            >
              ثبت
            </Button>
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
            <Button variant="ghost" mr={3} onClick={onCloseRemove}>
              بستن
            </Button>
            <Button colorScheme="red" onClick={() => handleRemove()}>
              حذف
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
