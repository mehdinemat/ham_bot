import {
  Badge,
  Box,
  Button,
  Checkbox,
  Grid,
  GridItem,
  HStack,
  IconButton,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useDisclosure,
  useToast,
  VStack,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import MainLayout from "../../components/ui/main-layout";
import { BooleanParam, useQueryParams, withDefault } from "use-query-params";
import { useForm } from "react-hook-form";
import {
  IoAdd,
  IoAlbumsOutline,
  IoArchiveOutline,
  IoCamera,
  IoCameraOutline,
  IoDocumentAttachOutline,
  IoEarth,
  IoPencil,
  IoPerson,
  IoPlayForward,
  IoPricetagOutline,
  IoPricetagsOutline,
  IoRemoveCircleOutline,
  IoSettings,
} from "react-icons/io5";
import useSWR from "swr";
import { getApi } from "../../components/lib/api";
import useMutation from "swr/mutation";
import Pagination from "../../components/Pagination2";
import { AiFillWechat, AiOutlineBank, AiOutlineTag } from "react-icons/ai";
import { BsFillChatQuoteFill } from "react-icons/bs";
import { FaCommentSms } from "react-icons/fa6";

const createPost = (url, { arg }) => {
  const api = getApi(); // getApi uses getConfig() safely
  console.log("add group");
  return api.post(url, arg, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const createPatch = (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.patch(url + `?id=${id}`, data, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};
const createPatchPath = (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.patch(url + `${id}`, data, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};
const createPutPath = (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.put(url + `/${id}`, data, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const roleItem = [
  {
    title: "cameras",
    label: "فیلم آنلاین",
    icon: <IoCameraOutline />,
  },
  { title: "stream", label: "نمایش استریم ها", icon: <IoPlayForward /> },
  { title: "archive", label: "فیلم های آرشیو شده", icon: <IoAlbumsOutline /> },
  {
    title: "archive_frame",
    label: "فریم های آرشیو شده",
    icon: <IoArchiveOutline />,
  },

  {
    title: "tagged",
    label: "فیلم های برچسب خورده",
    icon: <IoPricetagOutline />,
  },

  { title: "all", label: "فریم های برچسب خورده", icon: <IoPricetagsOutline /> },

  {
    title: "frame_control",
    label: "کنترل انسانی فریم های برچسب خورده",
    icon: <IoPricetagsOutline />,
  },

  {
    title: "bts",
    label: "فریم های برچسب خورده صحت سنجی شده با BTS",
    icon: <AiOutlineTag />,
  },

  { title: "activity", label: "بانک جامعه هدف", icon: <AiOutlineBank /> },

  { title: "sms", label: "ارسال پیامک به جامعه هدف", icon: <FaCommentSms /> },

  {
    title: "file",
    label: "تشکل پرونده قضایی جامعه هدف",
    icon: <IoDocumentAttachOutline />,
  },

  { title: "report_camera", label: "گزارشات دوربین", icon: <IoEarth /> },

  {
    title: "routing-od",
    label: "نمایش حجم تردد بین مناطق شهری",
    icon: <IoEarth />,
  },

  { title: "country-identity", label: "توزیع کشوری استانی", icon: <IoEarth /> },
  { title: "city-identity", label: "توزیع استانی شهرستانی", icon: <IoEarth /> },
  { title: "addstream", label: "اضافه کردن دوربین", icon: <IoCamera /> },
  { title: "settings", label: "مدیریت کاربران", icon: <IoPerson /> },
];

const roleDic = {
  response: "فیلم آنلاین",
  archive: "فیلم های آرشیو شده",
  archive_frame: "فریم های آرشیو شده",
  tagged: "فیلم های برچسب خورده",
  all: "فریم های برچسب خورده",
  stream: "نمایش استریم ها",
  frame_control: "کنترل انسانی فریم های برچسب خورده",
  title: "فریم های برچسب خورده صحت سنجی شده با BTS",
  activity: "بانک جامعه هدف",
  sms: "ارسال پیامک به جامعه هدف",
  file: "تشکل پرونده قضایی جامعه هدف",
  report_camera: "گزارشات دوربین",
  "routing-od": "نمایش حجم تردد بین مناطق شهری",
  "country-identity": "توزیع کشوری استانی",
  "city-identity": "توزیع استانی شهرستانی",
  addstream: "اضافه کردن دوربین",
  settings: "مدیریت کاربران",
};

const Index = () => {
  const toast = useToast();

  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isOpenEdit,
    onOpen: onOpenEdit,
    onClose: onCloseEdit,
  } = useDisclosure();
  const {
    isOpen: isOpenGroup,
    onOpen: onOpenGroup,
    onClose: onCloseGroup,
  } = useDisclosure();
  const {
    isOpen: isOpenRole,
    onOpen: onOpenRole,
    onClose: onCloseRole,
  } = useDisclosure();

  const [number, setNumber] = useState("");
  const [numberList, setNumberList] = useState([]);
  const [addUser, setAddUser] = useState("");
  const [groupName, setGroupName] = useState("");
  const [page, setPage] = useState(1);
  const [roleEdit, setRoleEdit] = useState([]);
  const [isAdmin, setIsAdmin] = useState([]);
  const [isEdit, setIsEdit] = useState();
  const [numberType, setNumberType] = useState("");
  const [userRole, setUserRole] = useState("");
  const [userSelected, setUserSelected] = useState("");

  const { register, setValue, getValues, handleSubmit, reset } = useForm();

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
  });

  const { data: dataNumber, isLoading: isLoadingNumber } = useSWR(
    `v2/users/get_account_phone_number_type`
  );
  const { data: dataSubject, isLoading } = useSWR(`v2/users/get_reply_subject`);
  const { data: dataLevel, isLoading: isLoadingLevel } = useSWR(
    `v2/users/get_account_level`
  );
  const { data: dataGroup, isLoading: isLoadingGroup } = useSWR(
    `v2/users/get_account_group`
  );
  const {
    data: dataUser,
    isLoading: isLoadingUserList,
    mutate,
  } = useSWR(`v2/users/?page=${page}`);

  const {
    trigger: triggerUser,
    isLoading: isLoadingUser,
    isMutating: isMutatingAddUser,
  } = useMutation(`v2/users/`, createPost, {
    onSuccess: () => {
      onClose();
      reset();
      mutate();
      setNumberType("");
      setNumberList([]);
      setNumber("");
      toast({ description: "کاربر جدید افزوده شد." });
    },
  });

  const {
    trigger: triggerAddGroup,
    isLoading: isLoadingAddGruop,
    isMutating,
  } = useMutation(`v2/users/create_account_group`, createPost, {
    onSuccess: () => {
      setAddUser("");
      onCloseGroup();
      setGroupName("");
      toast({ description: "گروه جدید افزوده شد." });
    },
  });

  const { trigger: triggerEdit, isLoading: isLoadingEdit } = useMutation(
    `v2/users`,
    createPutPath,
    {
      onSuccess: () => {
        onCloseEdit();
        toast({ description: "ویرایش انجام شد." });
        mutate();
      },
    }
  );

  const { trigger: triggerEditRole, isLoading: isLoadingEditRole } =
    useMutation(`v2/users/edit_user_role/`, createPatchPath, {
      onSuccess: () => {
        onCloseEdit();
        toast({ description: "ویرایش انجام شد." });
        mutate();
        onCloseRole();
      },
    });

  const handleNewUser = (e) => {
    triggerUser({ ...e, phone_numbers: numberList });
  };

  const handleAddNumber = () => {
    setNumberList((prev) => [
      ...prev,
      { phone_number_type: numberType, phone_number: number },
    ]);
    console.log({ phone_number_type: numberType, phone_number: number });
    setNumber("");
  };

  const handleAddGruop = () => {
    triggerAddGroup({ title: groupName });
  };

  const handleEditUser = (e) => {
    triggerEdit({ ...e, id: isEdit?.id, status: status || true });
  };

  const safeParse = (input) => {
    try {
      return JSON.parse(input || "[]"); // Default to an empty array
    } catch (error) {
      return [];
    }
  };

  const openModalEdit = (item) => {
    setIsEdit(item);
    setValue("name", item?.name);
    setValue("username", item?.username);
    setValue("national_number", item?.national_number);
    setValue("subjects", item?.subjects?.[0]?.id);
    setValue("level_id", item?.level_id);
    setValue("group_id", item?.group_id);
    setNumberList(
      item?.phone_numbers?.map((it) => ({
        phone_number_type: it?.kind,
        phone_number: it?.phone_number,
      })) || []
    );
    setRoleEdit(JSON.parse(item?.role));
    onOpenEdit();
  };

  const handleRemoveNumber = (number) => {
    setNumberList(numberList?.filter((item) => item?.phone_number != number));
  };

  const handlePageChange = (pageNumber) => {
    setPage(pageNumber);
  };

  useEffect(() => {
    setIsAdmin(localStorage.getItem("account_role"));
  }, []);

  const handleChangeRole = (role, id, super_admin) => {
    console.log(role, id, super_admin);
    triggerEditRole({
      id,
      role:
        role && super_admin
          ? JSON.stringify([
              ...roleItem?.map((item) => item?.title),
              "superadmin",
            ])
          : role
          ? JSON.stringify(roleItem?.map((item) => item?.title))
          : "",
    });
  };

  const handleAddRole = (role, id) => {
    triggerEditRole({ id, role: JSON.stringify(role) });
  };

  return (
    <MainLayout>
      <HStack
        colSpan={8}
        backgroundColor={"#f1f5f9"}
        backgroundImage={"../../public/Group.png"}
        backgroundSize={"cover"}
        w={"100%"}
        height={"100vh"}
        overflowY={"scroll"}
      >
        {/* <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout />} /> */}

        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          px={"20px"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"20px"}
          justifyContent={"space-between"}
          mt={window.innerWidth > 1600 ? "0px" : "0px"}
          height={"100vh"}
        >
          <VStack
            padding={"15px"}
            pt={"35px"}
            w={"100%"}
            alignItems={"start"}
            gap={"10px"}
            display={{ base: "none", lg: "flex" }}
          >
            <HStack w={"100%"} justifyContent={"start"}>
              <Button onClick={onOpen} colorScheme="blue">
                افزودن کاربر
              </Button>
              <Button onClick={onOpenGroup} colorScheme="blue">
                افزودن گروه
              </Button>

              {/* <IconButton icon={<IoArrowBackOutline />} variant={'ghost'} onClick={handleChangeMode} /> */}
            </HStack>
            <TableContainer
              w={"100%"}
              overflowY={"scroll"}
              h={"calc( 100vh - 200px )"}
              bgColor={"white"}
              border={"1px"}
              borderColor={"gray.200"}
              borderRadius={"20px"}
            >
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>ردیف</Th>
                    <Th>نام</Th>
                    <Th>نام کاربری</Th>
                    <Th>شماره تلفن</Th>
                    <Th>کدملی</Th>
                    <Th>گروه</Th>
                    <Th>دسترسی</Th>
                    <Th></Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {dataUser?.data?.map((item, index) => (
                    <Tr>
                      <Td>{index + 1}</Td>
                      <Td>{item?.name}</Td>
                      <Td>{item?.username}</Td>
                      <Td>
                        {item?.phone_numbers?.map((number) => (
                          <Badge>{number?.phone_number}</Badge>
                        ))}
                      </Td>
                      <Td>
                        <Badge colorScheme="blue">
                          {item?.national_number}
                        </Badge>
                      </Td>
                      <Td>
                        <Text>{item?.group}</Text>
                      </Td>
                      <Td>
                        <VStack
                          w={"100%"}
                          alignItems={"start"}
                          justifyContent={"start"}
                        >
                          <HStack justifyContent={"space-between"}>
                            <Text>سوپر ادمین</Text>
                            <Checkbox
                              isDisabled={
                                item?.role
                                  ? safeParse(isAdmin)?.length < 18
                                    ? true
                                    : false
                                  : safeParse(isAdmin)?.length >= 3
                                  ? false
                                  : true
                              }
                              colorScheme="blue"
                              isChecked={
                                item?.role
                                  ? safeParse(item?.role)?.length >= 18
                                  : false
                              }
                              onChange={(e) => {
                                if (e.target.checked) {
                                  handleChangeRole(true, item?.id, true);
                                } else {
                                  handleChangeRole(false, item?.id, true);
                                }
                              }}
                            ></Checkbox>
                          </HStack>
                          <HStack justifyContent={"space-between"}>
                            <Text>ادمین</Text>
                            <Checkbox
                              isDisabled={
                                item?.role
                                  ? safeParse(isAdmin)?.length < 18
                                    ? true
                                    : false
                                  : safeParse(isAdmin)?.length >= 3
                                  ? false
                                  : true
                              }
                              colorScheme="blue"
                              isChecked={
                                item?.role
                                  ? safeParse(item?.role)?.length == 17
                                  : false
                              }
                              onChange={(e) => {
                                if (e.target.checked) {
                                  handleChangeRole(true, item?.id, false);
                                } else {
                                  handleChangeRole(false, item?.id, false);
                                }
                              }}
                            ></Checkbox>
                          </HStack>
                          <HStack
                            justifyContent={"space-between"}
                            onClick={(e) => {
                              if (safeParse(isAdmin)?.length > 4) {
                                setUserRole(
                                  item?.role ? JSON?.parse(item?.role) : []
                                );
                                setUserSelected(item);
                                onOpenRole();
                              }
                            }}
                          >
                            <Text>کاربر</Text>
                            <Checkbox
                              colorScheme="blue"
                              isDisabled={
                                safeParse(isAdmin)?.length < 17 ? true : false
                              }
                              isChecked={
                                item?.role
                                  ? safeParse(item?.role)?.length >= 1 &&
                                    safeParse(item?.role)?.length < 17
                                  : false
                              }
                              // onClick={e => { console.log('clicedk') }}
                              //  onChange={e => {
                              //   if (e.target.checked) {
                              //     handleChangeRole('user', item?.id)
                              //     setUserRole('user')
                              //   } else {
                              //     handleChangeRole('', item?.id)
                              //     setUserRole('')
                              //   }
                              // }}
                            ></Checkbox>
                          </HStack>
                        </VStack>
                      </Td>
                      <Td>
                        <IconButton
                          icon={<IoPencil />}
                          colorScheme="blue"
                          variant={"outline"}
                          onClick={(e) => openModalEdit(item)}
                        />
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
            <HStack w={"100%"} alignItems={"center"} justifyContent={"center"}>
              <Pagination
                currentPage={parseInt(page)}
                totalPages={Math.ceil(dataUser?.total / 10)}
                onPageChange={handlePageChange}
                totalCount={dataUser?.total}
              />
            </HStack>

            <Modal isOpen={isOpenEdit} onClose={onCloseEdit} size={"2xl"}>
              <ModalOverlay />
              <ModalContent as={"form"} onSubmit={handleSubmit(handleEditUser)}>
                <ModalHeader>ویرایش</ModalHeader>
                <ModalCloseButton />
                <ModalBody as={VStack}>
                  <Select onChange={(e) => setStatus(e.target.value)}>
                    <option value={true}>فعال</option>
                    <option value={false}>غیرفعال</option>
                  </Select>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"} fontWeight={"bold"}>
                      نام:
                    </Text>
                    <Input {...register("first_name")} />
                  </HStack>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"} fontWeight={"bold"}>
                      نام خانوادگی:
                    </Text>
                    <Input {...register("last_name")} />
                  </HStack>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"} fontWeight={"bold"}>
                      نام کاربری:
                    </Text>
                    <Input {...register("username")} />
                  </HStack>
                  <VStack w={"100%"}>
                    <HStack w={"100%"} justifyContent={"space-between"}>
                      <Text w={"200px"} fontWeight={"bold"}>
                        شماره تلفن:
                      </Text>
                      <HStack w={"100%"}>
                        <Input
                          onChange={(e) => setNumber(e.target.value)}
                          value={number}
                        />
                        <Select
                          w={"200px"}
                          onChange={(e) => setNumberType(e.target.value)}
                        >
                          {dataNumber?.map((item) => (
                            <option value={item?.id}>{item?.title}</option>
                          ))}
                        </Select>
                        <IconButton
                          icon={<IoAdd />}
                          variant={"outline"}
                          onClick={handleAddNumber}
                        />
                      </HStack>
                    </HStack>
                    {numberList?.map((item) => (
                      <HStack w={"100%"} justifyContent={"space-between"}>
                        <Box w={"200px"}></Box>
                        <HStack w={"100%"} justifyContent={"space-between"}>
                          <HStack>
                            <Badge colorScheme="blue">
                              {item?.phone_number}
                            </Badge>
                            <Badge colorScheme="blue">
                              {dataNumber?.data?.find(
                                (it) => it.id == item?.phone_number_type
                              ).title || ""}
                            </Badge>
                          </HStack>
                          <IconButton
                            icon={<IoRemoveCircleOutline />}
                            variant={"ghost"}
                            onClick={(e) =>
                              handleRemoveNumber(item?.phone_number)
                            }
                          />
                        </HStack>
                      </HStack>
                    ))}
                  </VStack>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"} fontWeight={"bold"}>
                      کد ملی:
                    </Text>
                    <Input {...register("national_number")} />
                  </HStack>
                  {/* <HStack w={'100%'} justifyContent={'space-between'}>
                <Text w={'200px'} fontWeight={'bold'}>موضوع:</Text>
                <Select {...register('subjects')}>
                  {
                    dataSubject?.data?.map((item) => (
                      <option value={item?.id}>{item?.title}</option>
                    ))
                  }
                </Select>
              </HStack>
              <HStack w={'100%'} justifyContent={'space-between'}>
                <Text w={'200px'} fontWeight={'bold'}>سطح:</Text>
                <Select {...register('level_id')} >
                  {
                    dataLevel?.data?.map((item) => (
                      <option value={item?.id}>{item?.title}</option>
                    ))
                  }
                </Select>
              </HStack> */}

                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"} fontWeight={"bold"}>
                      گروه:
                    </Text>
                    <Select {...register("group_id")}>
                      <option value={0}>همه</option>
                      {dataGroup?.map((item) => (
                        <option value={item?.id}>{item?.title}</option>
                      ))}
                    </Select>
                  </HStack>
                  <VStack
                    w={"100%"}
                    alignItems={"start"}
                    justifyContent={"start"}
                  >
                    <Text fontWeight={"bold"} mt={"20px"}>
                      لیست دسترسی
                    </Text>
                    <Grid templateColumns="repeat(3, 1fr)" gap={2} w={"100%"}>
                      {roleEdit?.map((item) => (
                        <GridItem>
                          <Badge colorScheme="blue">{roleDic?.[item]}</Badge>
                        </GridItem>
                      ))}
                    </Grid>
                  </VStack>
                </ModalBody>

                <ModalFooter>
                  <Button variant="ghost" onClick={onCloseEdit}>
                    بستن
                  </Button>
                  <Button colorScheme="blue" mr={3} type="submit">
                    ثبت
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            {/* <Modal isOpen={isOpenRole} onClose={onCloseRole}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>انتخاب دسترسی</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              {
                roleItem?.map((item) => (
                  <HStack>
                    <IconButton colorScheme="blue" variant={'ghost'} icon={item?.icon} />
                    <Text>{item?.label}</Text>
                    {console.log(userRole)}
                    <Checkbox colorScheme="blue" isChecked={userRole?.includes(item?.title)} onChange={e => {
                      if (e.target.checked) {
                        setUserRole([...userRole, item?.title])
                      } else {
                        setUserRole(userRole?.filter((val) => (val != item?.title)))
                      }
                    }}></Checkbox>
                  </HStack>
                ))
              }
            </ModalBody>

            <ModalFooter>
              <Button colorScheme='blue' mr={3} onClick={e => handleAddRole(userRole, userSelected?.id)}>
                ثبت
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal> */}

            <Modal isOpen={isOpen} onClose={onClose} size={"2xl"}>
              <ModalOverlay />
              <ModalContent as={"form"} onSubmit={handleSubmit(handleNewUser)}>
                <ModalHeader>افزودن کاربر</ModalHeader>
                <ModalCloseButton />
                <ModalBody as={VStack}>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"}>نام:</Text>
                    <Input {...register("first_name")} />
                  </HStack>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"}>نام خانوادگی:</Text>
                    <Input {...register("last_name")} />
                  </HStack>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"}>نام کاربری:</Text>
                    <Input {...register("username")} />
                  </HStack>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"}>رمز عبور:</Text>
                    <Input {...register("password")} />
                  </HStack>
                  <VStack w={"100%"}>
                    <HStack w={"100%"} justifyContent={"space-between"}>
                      <Text w={"200px"}>شماره تلفن:</Text>
                      <HStack w={"100%"}>
                        <Input
                          onChange={(e) => setNumber(e.target.value)}
                          value={number}
                        />
                        <Select
                          w={"200px"}
                          onChange={(e) => setNumberType(e.target.value)}
                        >
                          {dataNumber?.map((item) => (
                            <option value={item?.id}>{item?.title}</option>
                          ))}
                        </Select>
                        <IconButton
                          icon={<IoAdd />}
                          variant={"outline"}
                          onClick={handleAddNumber}
                        />
                      </HStack>
                    </HStack>
                    {numberList?.map((item) => (
                      <HStack w={"100%"} justifyContent={"space-between"}>
                        <Box w={"200px"}></Box>
                        <HStack w={"100%"} justifyContent={"space-between"}>
                          <HStack>
                            <Badge colorScheme="blue">
                              {item?.phone_number}
                            </Badge>
                            <Badge colorScheme="blue">
                              {dataNumber?.data?.find(
                                (it) => it.id == item?.phone_number_type
                              ).title || ""}
                            </Badge>
                          </HStack>
                          <IconButton
                            icon={<IoRemoveCircleOutline />}
                            variant={"ghost"}
                            onClick={(e) =>
                              handleRemoveNumber(item?.phone_number)
                            }
                          />
                        </HStack>
                      </HStack>
                    ))}
                  </VStack>
                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"}>کد ملی:</Text>
                    <Input {...register("national_number")} />
                  </HStack>

                  <HStack w={"100%"} justifyContent={"space-between"}>
                    <Text w={"200px"}>گروه:</Text>
                    <Select {...register("group_id")}>
                      <option value={0}>همه</option>
                      {dataGroup?.map((item) => (
                        <option value={item?.id}>{item?.title}</option>
                      ))}
                    </Select>
                  </HStack>
                </ModalBody>

                <ModalFooter>
                  <Button variant="ghost" onClick={onClose}>
                    بستن
                  </Button>
                  <Button
                    colorScheme="blue"
                    mr={3}
                    type="submit"
                    isLoading={isMutatingAddUser}
                  >
                    ثبت
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            <Modal isOpen={isOpenGroup} onClose={onCloseGroup}>
              <ModalOverlay />
              <ModalContent>
                <ModalHeader>افزودن گروه</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  <VStack w={"100%"} alignItems={"start"}>
                    <Text fontWeight={"bold"}>نام گروه:</Text>
                    <Input onChange={(e) => setGroupName(e.target.value)} />
                  </VStack>
                </ModalBody>

                <ModalFooter>
                  <Button variant="ghost" onClick={onCloseGroup}>
                    بستن
                  </Button>
                  <Button
                    colorScheme="blue"
                    mr={3}
                    onClick={(e) => handleAddGruop()}
                    isLoading={isMutating}
                  >
                    ثبت
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>

            <Modal isOpen={isOpenRole} onClose={onCloseRole}>
              <ModalOverlay />
              <ModalContent>
                <ModalHeader>انتخاب دسترسی</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                  {roleItem?.map((item) => (
                    <HStack>
                      <IconButton
                        colorScheme="blue"
                        variant={"ghost"}
                        icon={item?.icon}
                      />
                      <Text>{item?.label}</Text>
                      <Checkbox
                        colorScheme="blue"
                        isChecked={userRole?.includes(item?.title)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setUserRole([...userRole, item?.title]);
                          } else {
                            setUserRole(
                              userRole?.filter((val) => val != item?.title)
                            );
                          }
                        }}
                      ></Checkbox>
                    </HStack>
                  ))}
                </ModalBody>

                <ModalFooter>
                  <Button
                    colorScheme="blue"
                    mr={3}
                    onClick={(e) => handleAddRole(userRole, userSelected?.id)}
                  >
                    ثبت
                  </Button>
                </ModalFooter>
              </ModalContent>
            </Modal>
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  );
};

export default Index;
