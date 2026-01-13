import React, { useCallback, useEffect, useMemo, useState } from "react";
import MainLayout from "../../components/ui/main-layout";
import {
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Checkbox,
  Grid,
  GridItem,
  HStack,
  IconButton,
  Image,
  Input,
  InputGroup,
  InputRightElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Radio,
  RadioGroup,
  Select,
  Text,
  Textarea,
  Tooltip,
  useToast,
  VStack,
} from "@chakra-ui/react";
import {
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";

import useSWR from "swr";
import {
  Table,
  Thead,
  Tbody,
  Tfoot,
  Tr,
  Th,
  Td,
  TableCaption,
  TableContainer,
  useDisclosure,
  ModalFooter,
} from "@chakra-ui/react";
import { IoAdd, IoPencil, IoSearch, IoTrash } from "react-icons/io5";
import { Controller, useForm } from "react-hook-form";
import useMutation from "swr/mutation";
import Iran from "../../../public/Iran.json";
import _ from "lodash";
import { getApi } from "../../components/lib/api";
import axios from "axios";
import Pagination from "../../components/Pagination2";
import MapWithAccordion from "../../components/ui/MapWithAccordion";
import MapWithAccordionOffline from "../../components/ui/MapWithAccordianOffline";
import { PiMicrosoftExcelLogoDuotone } from "react-icons/pi";
import { RiResetLeftFill } from "react-icons/ri";
import useSWRMutation from "swr/mutation";
import { AiOutlineDelete } from "react-icons/ai";
import { BiReset } from "react-icons/bi";
import { DebouncedInput } from "../../components/base/input";
import { getConfig } from "../../config";

const deviceType = [
  {
    name: "CPU",
    label: "cpu",
  },
  {
    name: "GPU0",
    label: "G0",
  },
  {
    name: "GPU1",
    label: "G1",
  },
  {
    name: "GPU2",
    label: "G2",
  },
];

const postRequest = (url, { arg }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.post(url, arg, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const deleteRequest = (url, { arg }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.delete(url + arg, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const deleteRequestQuery = (url, { arg: { stream_type, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.delete(url + `?stream_type=${stream_type}`, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
};

const updateRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.put(url + id, data, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
  // return axios.put(baseUrl + url + arg)
};
const updatePostRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi(); // getApi uses getConfig() safely

  return api.post(url, data, {
    headers: {
      Authorization: "Bearer " + localStorage.getItem("tokencameratracker"),
    },
  });
  // return axios.put(baseUrl + url + arg)
};

const Main = () => {
  const toast = useToast();

  const {
    isOpen: isOpenDelete,
    onOpen: onOpenDelete,
    onClose: onCloseDelete,
  } = useDisclosure();

  const {
    isOpen: isOpenDeleteGpu,
    onOpen: onOpenDeleteGpu,
    onClose: onCloseDeleteGpu,
  } = useDisclosure();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState("");
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [edit, setEdit] = useState("");
  const [deleteItem, setDeleteItem] = useState("");
  const [clickedPosition, setClickedPosition] = useState({
    lat: 35.6892,
    lng: 51.389,
  });

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    province: withDefault(StringParam, "مرکزی"),
    page: withDefault(NumberParam, 1),
    search: withDefault(StringParam, ""),
  });

  const IranList = useMemo(() => _.groupBy(Iran, "province"), [Iran]);

  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isOpenStreet,
    onOpen: onOpenStreet,
    onClose: onCloseStreet,
  } = useDisclosure();
  const {
    isOpen: isOpenDescription,
    onOpen: onOpenDescription,
    onClose: onCloseDescription,
  } = useDisclosure();
  const {
    isOpen: isOpenTags,
    onOpen: onOpenTags,
    onClose: onCloseTags,
  } = useDisclosure();
  const {
    isOpen: isOpenLeaderGroups,
    onOpen: onOpenLeaderGroups,
    onClose: onCloseLeaderGroups,
  } = useDisclosure();
  const {
    isOpen: isOpenExcel,
    onOpen: onOpenExcel,
    onClose: onCloseExcel,
  } = useDisclosure();

  const [file, setFile] = useState(null);
  const [deleteDevice, setDeleteDevice] = useState("GPU");

  const { register, setValue, getValues, handleSubmit, reset, watch, control } =
    useForm();
  const {
    register: registerStreet,
    setValue: setValueStreet,
    getValues: getValuesStreet,
    handleSubmit: handleSubmitStreet,
    reset: resetStreet,
    watch: watchStreet,
  } = useForm();
  const {
    register: registerDescription,
    setValue: setValueDescription,
    getValues: getValuesDescription,
    handleSubmit: handleSubmitDescription,
    reset: resetDescription,
    watch: watchDescription,
  } = useForm();
  const {
    register: registerTags,
    setValue: setValueTags,
    getValues: getValuesTags,
    handleSubmit: handleSubmitTags,
    reset: resetTags,
    watch: watchTags,
  } = useForm();
  const {
    register: registerLeaderGroups,
    setValue: setValueLeaderGroups,
    getValues: getValuesLeaderGroups,
    handleSubmit: handleSubmitLeaderGroups,
    reset: resetLeaderGroups,
    watch: watchLeaderGroups,
  } = useForm();

  const {
    data: dataCamera,
    isLoading,
    mutate,
  } = useSWR(
    `/v2/stream/?is_streaming=1,0&kind=0,1&page=${filters?.page}&limit=10&online=0,1&search_param=${filters?.search}`
  );

  const {
    data: dataGroup,
    isLoading: isLoadingGroup,
    mutate: mutateGroup,
  } = useSWR(
    `/v2/stream/camera_groups?group_type=${
      watch("kind") == "1" ? "mardomi" : "sabet"
    }`
  );
  const {
    data: dataTags,
    isLoading: isLoadingTags,
    mutate: mutateTags,
  } = useSWR(`/v2/stream/tags`);
  const {
    data: dataStreet,
    isLoading: isLoadingStreet,
    mutate: mutateStreet,
  } = useSWR(`/v2/stream/streets`);

  const {
    data: dataDescription,
    isLoading: isLoadingDescription,
    mutate: mutateDescription,
  } = useSWR(`/v2/stream/explains`);

  const { trigger: triggerDeleteCamera, isLoading: isLoadingDeleteCamera } =
    useMutation("/v2/stream/", deleteRequest, {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "دوربین با موفقیت حذف شد.",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        onCloseDelete();
        mutate();
      },
    });
  const { trigger: triggerTagsUpdate, isLoading: isLoadingTagsUpdate } =
    useMutation("/v2/stream/tags", updatePostRequest, {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "عملیات با موفقیت انجام شد.",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        mutateTags();
        onCloseTags();
      },
    });
  const {
    trigger: triggerLeaderGroupsUpdate,
    isLoading: isLoadingLeaderGroupsUpdate,
  } = useMutation("/v2/agent/leader_groups", updatePostRequest, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "عملیات با موفقیت انجام شد.",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
      mutateGroup();
      onCloseLeaderGroups();
    },
  });
  const { trigger: triggerStreetUpdate, isLoading: isLoadingStreetUpdate } =
    useMutation("/v2/stream/streets", updatePostRequest, {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "عملیات با موفقیت انجام شد.",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        mutateStreet();
        onCloseStreet();
      },
    });

  const {
    trigger: triggerDescriptionUpdate,
    isLoading: isLoadingDescriptionUpdate,
  } = useMutation("/v2/stream/explains", updatePostRequest, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "عملیات با موفقیت انجام شد.",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
      mutateDescription();
      onCloseDescription();
    },
  });

  const { trigger: triggerCameraUpdate, isLoading: isLoadingUpdate } =
    useMutation("/v2/stream/", updateRequest, {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "دوربین با موفقیت ویرایش شد.",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        mutate();
        onClose();
      },
    });

  const {
    trigger: cameraTrigger,
    isMutating: isCameraMutating,
    isLoading: isCameraLoading,
  } = useMutation(`/v2/stream/`, postRequest, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "دوربین با موفقیت اضافه شد.",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
      mutate();
      onClose();
    },
  });

  const { trigger: triggerRefresh, isMutating } = useSWRMutation(
    `/v2/stream/refresh-streams`,
    postRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "عملیات با موفقیت انجام شد",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
      },
    }
  );
  const { trigger: triggerReset, isMutating: isMutatingReset } = useSWRMutation(
    `/v2/stream/reset_streams?stream_list_empty=false`,
    postRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "عملیات با موفقیت انجام شد",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
      },
    }
  );

  const { trigger: triggerDelete, isMutating: isMutatingDelete } =
    useSWRMutation(`/v2/stream/streams`, deleteRequestQuery, {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "عملیات با موفقیت انجام شد.",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        onCloseDeleteGpu();
      },
    });

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUploadExcel = async () => {
    if (!file) return alert("لطفاً فایل انتخاب کنید");
    const api = getApi();
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await api.post("/v2/stream/file", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Upload success:", res.data);
      onCloseExcel();
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  const handleAddCamera = (e) => {
    const cleaned = cleanFormData(e);

    cameraTrigger({
      ...cleaned,
      lat: clickedPosition.lat?.toFixed(5),
      lng: clickedPosition.lng?.toFixed(5),
    });
  };

  const handleEditRequest = (e) => {
    const cleaned = cleanFormData(e);

    triggerCameraUpdate({
      ...cleaned,
      id: edit?.id,
      lat: clickedPosition?.lat,
      lng: clickedPosition?.lng,
    });
  };

  const cleanFormData = (data) => {
    return Object.fromEntries(
      Object.entries(data).map(([key, value]) => {
        if (
          value === "" ||
          value === undefined ||
          value === null ||
          (Array.isArray(value) && value.length === 0)
        ) {
          return [key, null];
        }
        return [key, value];
      })
    );
  };

  const handleRemoveCamera = (id) => {
    onOpenDelete();
    setDeleteItem(id);
  };
  const handleDeleteClick = () => {
    triggerDeleteCamera(deleteItem);
  };
  useEffect(() => {
    if (!isOpenDelete) {
      setDeleteItem("");
    }
  }, [isOpenDelete]);

  const handleEditCamera = (item) => {
    setEdit(item);
    // IMPORTANT: province first
    setValue("province", item?.province);
    setTimeout(() => {
      setValue("city", item?.city);
    }, [1000]);
    // other fields
    setValue("stream_url", item?.stream_url);
    setValue("quality", item?.quality);
    setValue("kind", item?.kind);
    setValue("name_1", item?.name_1);
    setValue("name_2", item?.name_2);
    setValue("device_type", item?.device_type);
    setValue("is_good", item?.is_good ? "true" : "false");
    setValue("leader_group_id", item?.leader_group?.id || "");
    setValue("group_tag_id", item?.group_tag_id || "");
    setValue("street_id", item?.street?.id || "");
    setValue("explain_id", item?.explain?.id || "");

    if (item?.lat && item?.lng) {
      setClickedPosition({ lat: item.lat, lng: item.lng });
    } else {
      setClickedPosition({ lat: 35.6892, lng: 51.389 });
    }

    onOpen();
  };

  useEffect(() => {
    if (!isOpen) {
      reset();
      setEdit("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!edit) {
    }
    setValue("city", IranList?.[watch("province")]?.[0]?.city);
    setFilters({ province: watch("province") });
  }, [watch("province")]);

  const handlePageChange = (e) => {
    setFilters({ page: e });
  };

  const handleClickRefresh = () => {
    triggerRefresh();
  };
  const handleClickReset = () => {
    triggerReset();
  };
  const handleClickDelete = () => {
    onOpenDeleteGpu();
  };
  const submitDeleteDevice = () => {
    triggerDelete({ stream_type: deleteDevice });
  };

  const sendTagsForm = (e) => {
    triggerTagsUpdate(e);
  };
  const sendLeaderGroupsTags = (e) => {
    triggerLeaderGroupsUpdate({ data: { ...e, kind: "sabet" } });
  };
  const sendDescriptionForm = (e) => {
    triggerDescriptionUpdate(e);
  };
  const sendStreetForm = (e) => {
    triggerStreetUpdate(e);
  };

  return (
    <MainLayout>
      <HStack
        backgroundColor={"#f1f5f9"}
        backgroundImage={"../../public/Group.png"}
        backgroundSize={"cover"}
      >
        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          paddingY={"20px"}
          px={"20px"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"20px"}
          overflow={"auto"}
          justifyContent={"space-between"}
        >
          <HStack w={"100%"} justifyContent={"space-between"}>
            <InputGroup w={"200px"}>
              <Input
                bgColor={"white"}
                color={"black"}
                placeholder="جستجو..."
                as={DebouncedInput}
                onChange={(e) => setFilters({ search: e })}
              />
              <InputRightElement>
                <IoSearch />
              </InputRightElement>
            </InputGroup>
            <HStack>
              <Button
                rightIcon={<PiMicrosoftExcelLogoDuotone />}
                as="a"
                backgroundColor={"#0F172A"}
                color={"white"}
                m={"10px"}
                fontWeight={"soft"}
                href="/sample_streams.csv"
                download
              >
                فایل نمونه
              </Button>
              <Button
                rightIcon={<PiMicrosoftExcelLogoDuotone />}
                backgroundColor={"#0F172A"}
                color={"white"}
                m={"10px"}
                fontWeight={"soft"}
                onClick={(e) => onOpenExcel()}
              >
                آپلود اکسل
              </Button>
              <Button
                rightIcon={<IoAdd />}
                backgroundColor={"#0F172A"}
                color={"white"}
                m={"10px"}
                fontWeight={"soft"}
                onClick={onOpen}
              >
                افزودن دروبین
              </Button>
              <Tooltip label="ریست hls">
                <IconButton
                  icon={<BiReset color="white" />}
                  backgroundColor={"#0F172A"}
                  onClick={(e) => handleClickReset()}
                />
              </Tooltip>
              <Tooltip label="رفرش">
                <IconButton
                  icon={<RiResetLeftFill color="white" />}
                  backgroundColor={"#0F172A"}
                  onClick={(e) => handleClickRefresh()}
                />
              </Tooltip>
              <IconButton
                icon={<AiOutlineDelete color="white" />}
                backgroundColor={"#0F172A"}
                onClick={(e) => handleClickDelete()}
              />
            </HStack>
          </HStack>
          <Card w={"100%"}>
            <TableContainer w={"100%"}>
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>ردیف</Th>
                    <Th>شناسه</Th>
                    <Th w={"100px"} whiteSpace={"normal"}>
                      نام دوربین
                    </Th>
                    <Th>آدرس</Th>
                    <Th>وضعیت مناسب بودن</Th>
                    <Th>نوع</Th>
                    <Th>فعال</Th>
                    <Th></Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {dataCamera?.data?.map((item, index) => (
                    <Tr>
                      <Td>{(filters?.page - 1) * 10 + (index + 1)}</Td>
                      <Td>{item?.id}</Td>
                      <Td
                        w={"200px"}
                        whiteSpace={"normal"}
                        wordBreak="break-all"
                      >
                        {item?.leader_group?.label}_{item?.name_1}
                      </Td>
                      <Td>
                        {item?.province} {item?.city}
                        {item?.street?.label && " " + item?.street?.label}
                      </Td>
                      <Td>
                        <HStack>
                          {item?.is_good ? (
                            <Badge
                              colorScheme="green"
                              shadow={"sm"}
                              borderRadius={"5px"}
                            >
                              مناسب
                            </Badge>
                          ) : (
                            <Badge
                              colorScheme="red"
                              shadow={"sm"}
                              borderRadius={"5px"}
                            >
                              نامناسب
                            </Badge>
                          )}
                          <Text>{item?.explain?.label}</Text>
                        </HStack>
                      </Td>
                      <Td>{item?.kind == "0" ? "ثابت" : "مردمی"}</Td>
                      <Td>
                        <Checkbox
                          isChecked={item?.status}
                          onChange={(e) => {
                            if (e.target.checked) {
                              triggerCameraUpdate({
                                status: true,
                                id: item?.id,
                              });
                            } else {
                              triggerCameraUpdate({
                                status: false,
                                id: item?.id,
                              });
                            }
                          }}
                        ></Checkbox>
                      </Td>
                      <Td>
                        <HStack>
                          <IconButton
                            icon={<IoPencil />}
                            onClick={(e) => handleEditCamera(item)}
                            shadow={"sm"}
                          />
                          <IconButton
                            icon={<IoTrash />}
                            colorScheme="red"
                            onClick={(e) => handleRemoveCamera(item?.id)}
                            shadow={"sm"}
                          />
                        </HStack>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          </Card>
          <Pagination
            currentPage={parseInt(filters?.page)}
            totalPages={Math.ceil(dataCamera?.total / 10)}
            onPageChange={handlePageChange}
            totalCount={dataCamera?.total}
          />
        </VStack>
      </HStack>

      <Modal isOpen={isOpen} onClose={onClose} size={"5xl"}>
        <ModalOverlay />
        <ModalContent
          as={"form"}
          onSubmit={handleSubmit(edit ? handleEditRequest : handleAddCamera)}
        >
          <ModalHeader>
            {edit ? <Text>ویرایش دوربین</Text> : <Text>افزودن دوربین</Text>}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack w={"100%"} alignItems={"start"} gap={"20px"}>
              <VStack w="full" alignItems={"start"}>
                <Text fontWeight={"bold"} w={"200px"}>
                  URL:
                </Text>
                <Textarea
                  {...register("stream_url")}
                  isDisabled={watch("kind") == "1"}
                />
              </VStack>

              <HStack w={"100%"}>
                <VStack w={"full"}>
                  <Text fontWeight={"bold"} w={"300px"}>
                    استان:
                  </Text>
                  <Select
                    {...register("province")}
                    isDisabled={watch("kind") == "1"}
                  >
                    {Object.keys(IranList)?.map((item) => (
                      <option value={item}>{item}</option>
                    ))}
                  </Select>
                </VStack>

                <VStack w={"full"} alignItems={"start"}>
                  <Text fontWeight={"bold"} w={"fit-content"}>
                    شهر:
                  </Text>
                  {
                    <Select
                      {...register("city")}
                      isDisabled={watch("kind") == "1"}
                    >
                      {IranList?.[watch("province")]?.map((item) => (
                        <option value={item?.city}>{item?.city}</option>
                      ))}
                    </Select>
                  }
                </VStack>

                <VStack w={"full"} alignItems={"start"}>
                  <Text fontWeight={"bold"} w={"fit-content"}>
                    خیابان:
                  </Text>
                  <HStack w={"100%"}>
                    <Select
                      {...register("street_id")}
                      isDisabled={watch("kind") == "1"}
                    >
                      <option value={""}>انتخاب خیابان</option>
                      {dataStreet?.streets?.map((item) => (
                        <option value={item?.id?.toString()}>
                          {item.label}
                        </option>
                      ))}
                    </Select>
                    <IconButton
                      icon={<IoAdd />}
                      onClick={(e) => onOpenDescription()}
                      shadow={"sm"}
                    />
                  </HStack>
                </VStack>
              </HStack>

              <VStack alignItems={"start"} justifyContent={"start"} w={"100%"}>
                <Text fontWeight={"bold"} w={"250px"}>
                  وضعیت مناسب بودن:
                </Text>
                <Controller
                  name="is_good"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup {...field} isDisabled={watch("kind") == "1"}>
                      <HStack
                        h={"100%"}
                        alignItems={"start"}
                        justifyContent={"start"}
                      >
                        <Radio value="true">مناسب</Radio>
                        <Radio value="false">نامناسب</Radio>
                      </HStack>
                    </RadioGroup>
                  )}
                />
                <HStack w={"100%"}>
                  <Select
                    {...register("explain_id")}
                    isDisabled={
                      watch("kind") == "1" || watch("is_good") == "true"
                    }
                  >
                    <option value={""}>انتخاب توضیحات</option>
                    {dataDescription?.explains?.map((item) => (
                      <option value={item?.id?.toString()}>{item.label}</option>
                    ))}
                  </Select>
                  <IconButton
                    icon={<IoAdd />}
                    onClick={(e) => onOpenDescription()}
                    shadow={"sm"}
                  />
                </HStack>
              </VStack>

              <HStack w={"100%"} gap={"10px"}>
                <VStack w={"full"} alignItems={"start"}>
                  <Text fontWeight={"bold"} w={"300px"}>
                    گروه:
                  </Text>
                  <HStack w={"100%"}>
                    <Select
                      {...register("leader_group_id")}
                      isDisabled={watch("kind") == "1"}
                    >
                      <option value={""}>انتخاب گروه</option>
                      {dataGroup?.camera_groups?.map((item) => (
                        <option value={item?.id?.toString()}>
                          {item.label}
                        </option>
                      ))}
                    </Select>
                    <IconButton
                      icon={<IoAdd />}
                      onClick={(e) => onOpenLeaderGroups()}
                      shadow={"sm"}
                    />
                  </HStack>
                </VStack>
                <VStack w={"full"} alignItems={"start"}>
                  <Text
                    fontWeight={"bold"}
                    whiteSpace={"nowrap"}
                    w={"max-content"}
                  >
                    زیر گروه:
                  </Text>
                  <HStack w={"100%"}>
                    <Select
                      {...register("group_tag_id")}
                      isDisabled={watch("kind") == "1"}
                    >
                      <option value={""}>انتخاب زیر گروه</option>
                      {dataTags?.tags?.map((item) => (
                        <option value={item?.id?.toString()}>
                          {item.label}
                        </option>
                      ))}
                    </Select>
                    <IconButton
                      icon={<IoAdd />}
                      onClick={(e) => onOpenTags()}
                      shadow={"sm"}
                    />
                  </HStack>
                </VStack>
              </HStack>

              <HStack w={"100%"}>
                <VStack w={"full"}>
                  <Text fontWeight={"bold"} w={"300px"}>
                    نام دوربین:
                  </Text>
                  <Input
                    {...register("name_1")}
                    isDisabled={watch("kind") == "1"}
                  />
                </VStack>
                <VStack w={"full"} alignItems={"start"}>
                  <Text
                    fontWeight={"bold"}
                    w={"fit-content"}
                    whiteSpace={"nowrap"}
                  >
                    نام دوربین2:
                  </Text>
                  <Input
                    {...register("name_2")}
                    isDisabled={watch("kind") == "1"}
                  />
                </VStack>
                <VStack w={"full"} alignItems={"start"}>
                  <Text
                    fontWeight={"bold"}
                    whiteSpace={"nowrap"}
                    w={"fit-content"}
                  >
                    کیفیت دوربین:
                  </Text>
                  <Input
                    {...register("quality")}
                    isDisabled={watch("kind") == "1"}
                  />
                </VStack>
              </HStack>

              <VStack w={"full"} alignItems={"start"}>
                <Text fontWeight={"bold"} w={"200px"}>
                  سخت افزار:
                </Text>
                <Select
                  {...register("device_type")}
                  isDisabled={watch("kind") == "1"}
                >
                  {deviceType?.map((item) => (
                    <option value={item?.label}>{item?.name}</option>
                  ))}
                </Select>
              </VStack>

              <VStack>
                <Text fontWeight={"bold"} w={"160px"}>
                  نوع:
                </Text>
                <RadioGroup
                  value={watch("kind")} // ← this makes RHF control the value
                  onChange={(val) => setValue("kind", val)} // ← this ensures "0" is captured
                >
                  <Radio value="0">ثابت</Radio>
                  <Radio value="1">مردمی</Radio>
                </RadioGroup>
              </VStack>

              <HStack mt={"0px"} w={"full"}>
                <VStack w={"full"} alignItems={"start"}>
                  <Text fontWeight={"bold"} w={"300px"}>
                    latitude:
                  </Text>
                  <Input
                    isDisabled={watch("kind") == "1"}
                    type="number"
                    value={clickedPosition?.lat}
                    onChange={(e) =>
                      setClickedPosition({
                        lng: clickedPosition?.lng,
                        lat: e.target.value,
                      })
                    }
                  />
                </VStack>
                <VStack w={"full"} alignItems={"start"}>
                  <Text fontWeight={"bold"} w={"fit-content"}>
                    longitude:
                  </Text>
                  <Input
                    isDisabled={watch("kind") == "1"}
                    type="number"
                    value={clickedPosition?.lng}
                    onChange={(e) =>
                      setClickedPosition({
                        lat: clickedPosition?.lat,
                        lng: e.target.value,
                      })
                    }
                  />
                </VStack>
              </HStack>
              {!getConfig()?.MAP_LINK ? (
                <MapWithAccordion
                  setClickedPosition={setClickedPosition}
                  clickedPosition={clickedPosition}
                />
              ) : (
                <MapWithAccordionOffline
                  setClickedPosition={setClickedPosition}
                  clickedPosition={clickedPosition}
                />
              )}
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              mr={3}
              type="submit"
              isLoading={isCameraMutating}
            >
              ثبت
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenDelete} onClose={onCloseDelete}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>حذف</ModalHeader>
          <ModalCloseButton />
          <ModalBody fontWeight={"bold"}>آیا دوربین حذف شود؟</ModalBody>

          <ModalFooter gap={"2px"}>
            <Button variant="outline" onClick={onCloseDelete}>
              بستن
            </Button>
            <Button
              colorScheme="red"
              mr={3}
              onClick={(e) => handleDeleteClick()}
            >
              حذف
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenExcel} onClose={onCloseExcel}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>آپلود اکسل</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Input type="file" onChange={handleFileChange} />
          </ModalBody>

          <ModalFooter>
            <Button colorScheme="blue" mr={3} onClick={onCloseExcel}>
              بستن
            </Button>
            <Button variant="ghost" onClick={(e) => handleUploadExcel()}>
              آپلود
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenDeleteGpu} onClose={onCloseDeleteGpu}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>حذف</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <RadioGroup
              onChange={(e) => setDeleteDevice(e)}
              value={deleteDevice}
            >
              <Radio value="GPU">GPU</Radio>
              <Radio value="CPU">CPU</Radio>
            </RadioGroup>
          </ModalBody>

          <ModalFooter>
            <Button variant={"ghost"} mr={3} onClick={onCloseDeleteGpu}>
              بستن
            </Button>
            <Button
              colorScheme="blue"
              onClick={(e) => submitDeleteDevice()}
              isLoading={isMutatingDelete}
            >
              ارسال
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenLeaderGroups} onClose={onCloseLeaderGroups}>
        <ModalOverlay />
        <ModalContent
          as={"form"}
          onSubmit={handleSubmitLeaderGroups(sendLeaderGroupsTags)}
        >
          <ModalHeader>افزودن گروه</ModalHeader>
          <ModalCloseButton />
          <ModalBody as={VStack} gap={"20px"}>
            <HStack w={"100%"} justifyContent={"space-between"}>
              <Text>نام:</Text>
              <Input w={"200px"} {...registerLeaderGroups("label")} />
            </HStack>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              variant="ghost"
              mr={3}
              onClick={onCloseLeaderGroups}
            >
              بستن
            </Button>
            <Button colorScheme="blue" type="submit">
              ثبت
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenTags} onClose={onCloseTags}>
        <ModalOverlay />
        <ModalContent as={"form"} onSubmit={handleSubmitTags(sendTagsForm)}>
          <ModalHeader>افزودن زیرگروه</ModalHeader>
          <ModalCloseButton />
          <ModalBody as={VStack} gap={"20px"}>
            <HStack w={"100%"} justifyContent={"space-between"}>
              <Text>نام:</Text>
              <Input w={"200px"} {...registerTags("label")} />
            </HStack>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              variant="ghost"
              mr={3}
              onClick={onCloseTags}
            >
              بستن
            </Button>
            <Button colorScheme="blue" type="submit">
              ثبت
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenStreet} onClose={onCloseStreet}>
        <ModalOverlay />
        <ModalContent as={"form"} onSubmit={handleSubmitStreet(sendStreetForm)}>
          <ModalHeader>افزودن خیابان</ModalHeader>
          <ModalCloseButton />
          <ModalBody as={VStack} gap={"20px"}>
            <HStack w={"100%"} justifyContent={"space-between"}>
              <Text>نام:</Text>
              <Input w={"200px"} {...registerStreet("label")} />
            </HStack>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              variant="ghost"
              mr={3}
              onClick={onCloseStreet}
            >
              بستن
            </Button>
            <Button colorScheme="blue" type="submit">
              ثبت
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Modal isOpen={isOpenDescription} onClose={onCloseDescription}>
        <ModalOverlay />
        <ModalContent
          as={"form"}
          onSubmit={handleSubmitDescription(sendDescriptionForm)}
        >
          <ModalHeader>افزودن توضیحات</ModalHeader>
          <ModalCloseButton />
          <ModalBody as={VStack} gap={"20px"}>
            <HStack w={"100%"} justifyContent={"space-between"}>
              <Text>نام:</Text>
              <Input w={"200px"} {...registerDescription("label")} />
            </HStack>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              variant="ghost"
              mr={3}
              onClick={onCloseDescription}
            >
              بستن
            </Button>
            <Button colorScheme="blue" type="submit">
              ثبت
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </MainLayout>
  );
};

export default Main;
