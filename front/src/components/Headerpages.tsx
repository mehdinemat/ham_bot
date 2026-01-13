import {
  AspectRatio,
  Box,
  Button,
  ButtonGroup,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  HStack,
  Icon,
  IconButton,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Radio,
  RadioGroup,
  Select,
  Text,
  Textarea,
  Tooltip,
  useColorModeValue,
  useDisclosure,
  useToast,
  VStack,
} from "@chakra-ui/react";
import React, { useEffect, useMemo, useState } from "react";
import {
  AiOutlineCloudUpload,
  AiOutlineFilter,
  AiOutlinePlus,
} from "react-icons/ai";
import {
  IoMenu,
  IoMagnet,
  IoPlay,
  IoVideocamOutline,
  IoCloseCircleOutline,
  IoTrash,
} from "react-icons/io5";
import {
  BooleanParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import { IoIosArrowForward, IoIosPause } from "react-icons/io";
import { FaCity, FaImage, FaTable } from "react-icons/fa";
import useSWRMutation from "swr/mutation";
import UploadFile from "./lib/uploadFile";
import UploadFile2 from "./lib/uploadFile2";
import MapWithAccordion from "./ui/MapWithAccordion";
import { useForm } from "react-hook-form";
import Iran from "../../public/Iran.json";
import _ from "lodash";
import { MdCameraAlt, MdHighQuality, MdLabel, MdPlace } from "react-icons/md";
import { getApi } from "./lib/api";
import { RiBattery2ChargeFill, RiBattery2ChargeLine } from "react-icons/ri";
import { BsPersonVideo } from "react-icons/bs";

const postRequest = (url, { arg }) => {
  const api = getApi();
  return api.post(url, arg);
};

const Headerpages = ({
  filterButton,
  title,
  filter = true,
  table = false,
  openTable = false,
  upload = false,
  identity = false,
  stopRequest,
  setStopRequest,
  stopActivity = false,
  charge = false,
  onControlCharge, 
  onControlEmptyCharge,
  ...props
}) => {
  const toast = useToast();

  const { register, setValue, getValues, handleSubmit, reset, watch } =
    useForm();
  const {
    register: registerCharge,
    setValue: setValueCharge,
    getValues: getValuesCharge,
    handleSubmit: handleSubmitCharge,
    reset: resetCharge,
    watch: watchChargec,
  } = useForm();

  const {
    isOpen: isOpenUpload,
    onOpen: onOpenUpload,
    onClose: onCloseUpload,
  } = useDisclosure();
  const {
    isOpen: isOpenUploadImage,
    onOpen: onOpenUploadImage,
    onClose: onCloseUploadImage,
  } = useDisclosure();

  const {
    isOpen: isOpenCharge,
    onOpen: onOpenCharge,
    onClose: onCloseCharge,
  } = useDisclosure();
  const [chargeType, setChargeType] = useState(0);

  const [file, setFile] = useState(null);
  const [files, setFiles] = useState(null);
  const [previews, setPreviews] = useState([]);

  const [clickedPosition, setClickedPosition] = useState({
    lat: 35.6892,
    lng: 51.389,
  });

  const IranList = useMemo(() => _.groupBy(Iran, "province"), [Iran]);
  const buttonBg = useColorModeValue("#0F172A", "#1A202C");

  const { trigger: triggerCharge, isMutating: isMtuatingCharge } =
    useSWRMutation(`/v2/analyze/charge`, postRequest, {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "عملیات با موفقیت انجام شد .",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
      },
    });
  const {
    trigger: triggerComplateCharge,
    isMutating: isMtuatingComplateCharge,
  } = useSWRMutation(`/v2/analyze/complate_charge`, postRequest, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "عملیات با موفقیت انجام شد .",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
    },
  });

  const { trigger, data, error, isMutating } = useSWRMutation(
    "/v2/stream/archive_videos",
    UploadFile,
    {
      onSuccess: () => {
        toast({
          title: "موفق.",
          description: "عملیات با موفقیت انجام شد .",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        onCloseUpload();
        props?.mutate();
        reset();
      },
    }
  );
  const {
    trigger: triggerPhoto,
    data: dataPhoto,
    error: errorPhoto,
    isMutating: isMutatingPhoto,
  } = useSWRMutation("/v2/vectorize/", UploadFile2, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "عملیات با موفقیت انجام شد .",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      onCloseUploadImage();
      props?.mutate();
      reset();
    },
  });

  const {
    trigger: triggerArchivePhoto,
    data: dataArchivePhoto,
    error: errorArchivePhoto,
    isMutating: isMutatingArchivePhoto,
  } = useSWRMutation("/v2/stream/archive_images", UploadFile, {
    onSuccess: () => {
      toast({
        title: "موفق.",
        description: "عملیات با موفقیت انجام شد .",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      onCloseUploadImage();
      props?.mutate();
      reset();
    },
  });
  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    province: withDefault(StringParam, "مرکزی"),
  });

  const handleSubmit2 = async (e) => {
    const formData = new FormData();

    if (!files || files.length === 0) {
      return toast({
        title: "خطا.",
        description: "هیچ فایلی انتخاب نشده.",
        status: "warning",
        duration: 5000,
        isClosable: true,
      });
    }

    try {
      await trigger({ ...e, files, clickedPosition });
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  useEffect(() => {
    if (!files || files.length === 0) {
      setPreviews([]);
      return;
    }

    const urls = files.map((file) => URL.createObjectURL(file));
    setPreviews(urls);

    // Cleanup URLs
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  useEffect(() => {
    setFilters({ province: watch("province") });
    setValue("city", IranList?.[watch("province")]?.[0]?.city);
  }, [watch("province")]);

  const handleSubmitPhoto = async (e) => {
    if (!files || files.length === 0) {
      return toast({
        title: "خطا.",
        description: "هیچ فایلی انتخاب نشده.",
        status: "warning",
        duration: 5000,
        isClosable: true,
      });
    }

    try {
      if (identity) {
        await triggerPhoto({ ...e, files, clickedPosition });
      } else {
        await triggerArchivePhoto({ ...e, files, clickedPosition });
      }
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  useEffect(() => {
    setFiles(null);
    reset();
  }, [isOpenUploadImage, isOpenUpload]);

  const onChargeClick = () => {
    setChargeType(1)
    onOpenCharge()
  }

  const onEmptyChargeClick = () => {
    setChargeType(0)
    onOpenCharge()
  }

  const handleCharge = (e) => {
    triggerCharge({ model_name: e?.charge });
  };

  const handleEmptyCharge = (e) => {
    triggerComplateCharge({ model_name: e?.charge });
  };

  const submitCharge = (e) => {
    chargeType == 0 ? handleEmptyCharge(e) : handleCharge(e);
  };

  const removeVideo = (index) => {
    const newFiles = [...files];
    newFiles.splice(index, 1); // remove file
    setFiles(newFiles);
  };

  return (
    <HStack w={"100%"} justifyContent={"space-between"} mb={"10px"}>
      <HStack>
        {/* {
          filters?.menu ? <IconButton icon={<IoIosArrowForward />} fontSize={'20px'} onClick={e => setFilters({ menu: !filters?.menu })} /> : <IconButton icon={<IoMenu />} onClick={e => setFilters({ menu: !filters?.menu })} fontSize={'20px'} />
        } */}

        <Text fontSize={"24px"}>{title}</Text>
      </HStack>

      <HStack spacing={2} alignItems="center" py={4} flexWrap="wrap">
        {stopActivity && (
          <Tooltip label={stopRequest ? "Resume" : "Pause"}>
            <IconButton
              icon={stopRequest ? <IoPlay /> : <IoIosPause />}
              aria-label="Toggle Stop Request"
              variant="solid"
              bg={buttonBg}
              color="white"
              onClick={() => setStopRequest(!stopRequest)}
              _hover={{ bg: "blue.700" }}
            />
          </Tooltip>
        )}

        {upload && (
          <>
            <Button
              leftIcon={<IoVideocamOutline fontSize={"25px"} />}
              variant="solid"
              bg={buttonBg}
              color="white"
              onClick={onOpenUpload}
              _hover={{ bg: "blue.700" }}
            >
              اضافه کردن فیلم آفلاین
            </Button>
            <Button
              leftIcon={<BsPersonVideo fontSize={"25px"} />}
              variant="solid"
              bg={buttonBg}
              color="white"
              onClick={onOpenUploadImage}
              _hover={{ bg: "blue.700" }}
            >
              اضافه کردن عکس آفلاین
            </Button>
          </>
        )}

        {identity && (
          <>
            <Button
              leftIcon={<AiOutlineCloudUpload />}
              variant="solid"
              bg={buttonBg}
              color="white"
              onClick={onOpenUploadImage}
              _hover={{ bg: "blue.700" }}
            >
              آپلود تصاویر جدید
            </Button>
            {/* <Button
              leftIcon={<AiOutlinePlus />}
              variant="solid"
              bg={buttonBg}
              color="white"
              onClick={onOpenLink}
              _hover={{ bg: 'blue.700' }}
            >
              افزودن تصاویر با آدرس
            </Button> */}
          </>
        )}

        {table && (
          <Tooltip label="نمایش جدول">
            <IconButton
              icon={<FaTable />}
              aria-label="Show Table"
              bg={buttonBg}
              color="white"
              onClick={openTable}
              _hover={{ bg: "blue.700" }}
            />
          </Tooltip>
        )}
        {charge && (
          <HStack>
            <Button bgColor={'#0F172A'} color={'white'} onClick={onControlEmptyCharge || onEmptyChargeClick} rightIcon={<RiBattery2ChargeLine />}>خالی کردن</Button>
	          <Button bgColor={'#0F172A'} color={'white'} onClick={onControlCharge || onChargeClick} rightIcon={<RiBattery2ChargeFill />}>شارژ</Button>
          </HStack>
        )}

        {filter && (
          <Button
            rightIcon={<AiOutlineFilter fontSize="20px" />}
            variant="solid"
            bg={buttonBg}
            color="white"
            onClick={filterButton}
            _hover={{ bg: "blue.700" }}
          >
            فیلتر و جستجو
          </Button>
        )}
      </HStack>

      <Modal isOpen={isOpenUpload} onClose={onCloseUpload} size={"2xl"}>
        <ModalOverlay />
        <ModalContent as="form" onSubmit={handleSubmit(handleSubmit2)}>
          <ModalHeader>آپلود ویدئو</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={6} align="stretch">
              <FormControl>
                <FormLabel fontWeight="bold">انتخاب فایل ویدیو</FormLabel>

                <Box
                  border="3px dashed #CBD5E0"
                  borderRadius="md"
                  p={6}
                  textAlign="center"
                  cursor="pointer"
                  background="white"
                  _hover={{ borderColor: "blue.400" }}
                  onClick={() => document.getElementById("videoInput").click()}
                >
                  <Text fontSize="md" color="gray.500">
                    فایل ویدیویی خود را انتخاب کنید
                  </Text>
                  <Text fontSize="sm" color="gray.400" mt={2}>
                    (فرمت: mp4, mov…)
                  </Text>
                </Box>

                {/* Hidden input — logic unchanged */}
                <Input
                  id="videoInput"
                  type="file"
                  multiple
                  accept="video/*"
                  display="none"
                  onChange={(e) => setFiles(Array.from(e.target.files))}
                />
              </FormControl>

              {previews.length > 0 && (
                <Grid
                  templateColumns="repeat(3, 1fr)"
                  gap={6}
                  mt={4}
                  bgColor={"gray.100"}
                  padding={"10px"}
                  borderRadius={"10px"}
                  border={"1px"}
                  borderColor={"gray.300"}
                >
                  {previews.map((url, i) => (
                    <Box key={i} position="relative">
                      <Flex justify="space-between" align="center" mb={2}>
                        <Text fontWeight="semibold">
                          پیش‌نمایش ویدیو {i + 1}
                        </Text>

                        {/* Remove Button */}
                        <Icon
                          as={IoTrash}
                          fontSize="15px"
                          color="red"
                          cursor={"pointer"}
                          variant="ghost"
                          onClick={() => removeVideo(i)}
                        />
                      </Flex>

                      <AspectRatio ratio={16 / 9} width="100%">
                        <video
                          src={url}
                          controls
                          style={{ borderRadius: "8px" }}
                        />
                      </AspectRatio>
                    </Box>
                  ))}
                </Grid>
              )}

              <Divider />

              {/* Province and City */}
              <HStack spacing={4}>
                <FormControl>
                  <FormLabel fontWeight="bold">استان</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={MdPlace} color="gray.400" />
                    </InputLeftElement>
                    <Select {...register("province")} textIndent={"20px"}>
                      {Object.keys(IranList)?.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </Select>
                  </InputGroup>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="bold">شهر</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={FaCity} color="gray.400" />
                    </InputLeftElement>
                    <Select {...register("city")} textIndent={"20px"}>
                      {IranList?.[filters?.province]?.map((item) => (
                        <option key={item?.city} value={item?.city}>
                          {item?.city}
                        </option>
                      ))}
                    </Select>
                  </InputGroup>
                </FormControl>
              </HStack>

              {/* Camera Details */}
              <HStack spacing={4}>
                <FormControl>
                  <FormLabel fontWeight="bold">گروه</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={MdLabel} color="gray.400" />
                    </InputLeftElement>
                    <Input {...register("name_1")} placeholder="نام گروه" />
                  </InputGroup>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="bold">نام دوربین</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={MdCameraAlt} color="gray.400" />
                    </InputLeftElement>
                    <Input {...register("name_2")} placeholder="نام دوربین" />
                  </InputGroup>
                </FormControl>
              </HStack>

              <HStack spacing={4}>
                <FormControl>
                  <FormLabel fontWeight="bold">کیفیت دوربین</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={MdHighQuality} color="gray.400" />
                    </InputLeftElement>
                    <Input
                      {...register("quality")}
                      placeholder="کیفیت مانند 1080p"
                    />
                  </InputGroup>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="bold">نوع</FormLabel>
                  <RadioGroup defaultValue="1">
                    <HStack spacing={4}>
                      <Radio value="1">ثابت</Radio>
                      <Radio value="0">مردمی</Radio>
                    </HStack>
                  </RadioGroup>
                </FormControl>
              </HStack>

              <Divider />

              {/* Map Section */}
              <FormControl>
                <FormLabel fontWeight="bold">موقعیت مکانی روی نقشه</FormLabel>
                <MapWithAccordion
                  setClickedPosition={setClickedPosition}
                  clickedPosition={clickedPosition}
                />
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button
              variant="ghost"
              colorScheme="blackAlpha"
              mr={3}
              onClick={onCloseUpload}
            >
              بستن
            </Button>
            <Button
              bg="#0F172A"
              color="white"
              type="submit"
              isLoading={isMutating}
            >
              ارسال
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {!identity && (
        <Modal
          isOpen={isOpenUploadImage}
          onClose={onCloseUploadImage}
          size={"2xl"}
        >
          <ModalOverlay />
          <ModalContent as="form" onSubmit={handleSubmit(handleSubmitPhoto)}>
            <ModalHeader>آپلود عکس</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={6} align="stretch">
                <FormControl>
                  <FormLabel fontWeight="bold">انتخاب فایل عکس</FormLabel>

                  <Box
                    border="3px dashed #CBD5E0"
                    borderRadius="md"
                    p={6}
                    textAlign="center"
                    cursor="pointer"
                    background="white"
                    _hover={{ borderColor: "blue.400" }}
                    onClick={() =>
                      document.getElementById("imageInput").click()
                    }
                  >
                    <Text fontSize="md" color="gray.500">
                      فایل تصویری خود را انتخاب کنید
                    </Text>
                    <Text fontSize="sm" color="gray.400" mt={2}>
                      (فرمت: jpg, png...)
                    </Text>
                  </Box>

                  {/* Hidden input — logic unchanged */}
                  <Input
                    id="imageInput"
                    type="file"
                    multiple
                    accept="image/*"
                    display="none"
                    background="white"
                    onChange={(e) => setFiles(Array.from(e.target.files))}
                  />
                </FormControl>

                {previews.length > 0 && (
                  <Grid
                    templateColumns="repeat(3, 1fr)"
                    gap={6}
                    mt={4}
                    bgColor={"gray.100"}
                    padding={"10px"}
                    borderRadius={"10px"}
                    border={"1px"}
                    borderColor={"gray.300"}
                  >
                    {previews.map((url, i) => (
                      <Box key={i} position="relative" role="group">
                        <Flex justify="space-between" align="center" mb={2}>
                          <Text fontWeight="semibold">تصویر {i + 1}</Text>

                          {/* Remove Button */}
                          <Icon
                            as={IoTrash}
                            fontSize="15px"
                            color="red"
                            cursor={"pointer"}
                            variant="ghost"
                            onClick={() => removeVideo(i)}
                          />
                        </Flex>

                        <Box
                          p={"3px"}
                          border={"1px"}
                          borderColor={"gray.200"}
                          borderRadius={"15px"}
                        >
                          <Image
                            src={url}
                            border={"1px"}
                            borderColor={"gray.200"}
                            borderRadius={"15px"}
                            _groupHover={{
                              transform: "scale(1.1)",
                              transition: "0.3s",
                            }}
                          />
                        </Box>
                      </Box>
                    ))}
                  </Grid>
                )}

                <Divider />

                <FormControl>
                  <FormLabel fontWeight="bold">شناسه</FormLabel>
                  <Input {...register("id")} background="white" p={2} />
                </FormControl>

                <HStack spacing={4}>
                  <FormControl>
                    <FormLabel fontWeight="bold">استان</FormLabel>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <Icon as={MdPlace} color="gray.400" />
                      </InputLeftElement>
                      <Select {...register("province")} textIndent={"20px"}>
                        {Object.keys(IranList)?.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </Select>
                    </InputGroup>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="bold">شهر</FormLabel>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <Icon as={FaCity} color="gray.400" />
                      </InputLeftElement>
                      <Select {...register("city")} textIndent={"20px"}>
                        {IranList?.[filters?.province]?.map((item) => (
                          <option key={item?.city} value={item?.city}>
                            {item?.city}
                          </option>
                        ))}
                      </Select>
                    </InputGroup>
                  </FormControl>
                </HStack>

                <HStack spacing={4}>
                  <FormControl>
                    <FormLabel fontWeight="bold">گروه</FormLabel>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <Icon as={MdLabel} color="gray.400" />
                      </InputLeftElement>
                      <Input {...register("name_1")} placeholder="نام گروه" />
                    </InputGroup>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="bold">نام دوربین</FormLabel>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <Icon as={MdCameraAlt} color="gray.400" />
                      </InputLeftElement>
                      <Input {...register("name_2")} placeholder="نام دوربین" />
                    </InputGroup>
                  </FormControl>
                </HStack>

                <HStack spacing={4}>
                  <FormControl>
                    <FormLabel fontWeight="bold">کیفیت دوربین</FormLabel>
                    <InputGroup>
                      <InputLeftElement pointerEvents="none">
                        <Icon as={MdHighQuality} color="gray.400" />
                      </InputLeftElement>
                      <Input
                        {...register("quality")}
                        placeholder="مثلاً 4K, HD"
                      />
                    </InputGroup>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="bold">نوع</FormLabel>
                    <RadioGroup defaultValue="1">
                      <HStack spacing={4}>
                        <Radio value="1">ثابت</Radio>
                        <Radio value="0">مردمی</Radio>
                      </HStack>
                    </RadioGroup>
                  </FormControl>
                </HStack>

                <Divider />

                {/* Map */}
                <FormControl>
                  <FormLabel fontWeight="bold">موقعیت مکانی روی نقشه</FormLabel>
                  <MapWithAccordion
                    setClickedPosition={setClickedPosition}
                    clickedPosition={clickedPosition}
                  />
                </FormControl>
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button
                variant="ghost"
                colorScheme="blackAlpha"
                mr={3}
                onClick={onCloseUploadImage}
              >
                بستن
              </Button>
              <Button
                backgroundColor="#0F172A"
                color="white"
                type="submit"
                isLoading={isMutatingPhoto}
              >
                ارسال
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      )}

      {identity && (
        <Modal
          isOpen={isOpenUploadImage}
          onClose={onCloseUploadImage}
          size={"2xl"}
        >
          <ModalOverlay />
          <ModalContent as="form" onSubmit={handleSubmit(handleSubmitPhoto)}>
            <ModalHeader>آپلود عکس</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={6} align="stretch">
                {/* File Input */}
                <FormControl>
                  <FormLabel fontWeight="bold">انتخاب فایل عکس</FormLabel>
                  <Input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => setFiles(Array.from(e.target.files))}
                    background="white"
                    p={2}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="bold">شناسه</FormLabel>
                  <Input {...register("id")} background="white" p={2} />
                </FormControl>

                {/* <Divider />

              <HStack spacing={4}>
                <FormControl>
                  <FormLabel fontWeight="bold">استان</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={MdPlace} color="gray.400" />
                    </InputLeftElement>
                    <Select {...register('province')} textIndent={'20px'}>
                      {Object.keys(IranList)?.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </Select>
                  </InputGroup>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="bold">شهر</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={FaCity} color="gray.400" />
                    </InputLeftElement>
                    <Select {...register('city')} textIndent={'20px'}>
                      {IranList?.[filters?.province]?.map((item) => (
                        <option key={item?.city} value={item?.city}>
                          {item?.city}
                        </option>
                      ))}
                    </Select>
                  </InputGroup>
                </FormControl>
              </HStack> */}

                {/* <HStack spacing={4}>
                <FormControl>
                  <FormLabel fontWeight="bold">گروه</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={MdLabel} color="gray.400" />
                    </InputLeftElement>
                    <Input {...register('name_1')} placeholder="نام گروه" />
                  </InputGroup>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="bold">نام دوربین</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={MdCameraAlt} color="gray.400" />
                    </InputLeftElement>
                    <Input {...register('name_2')} placeholder="نام دوربین" />
                  </InputGroup>
                </FormControl>
              </HStack>

              <HStack spacing={4}>
                <FormControl>
                  <FormLabel fontWeight="bold">کیفیت دوربین</FormLabel>
                  <InputGroup>
                    <InputLeftElement pointerEvents="none">
                      <Icon as={MdHighQuality} color="gray.400" />
                    </InputLeftElement>
                    <Input {...register('quality')} placeholder="مثلاً 4K, HD" />
                  </InputGroup>
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="bold">نوع</FormLabel>
                  <RadioGroup defaultValue="1">
                    <HStack spacing={4}>
                      <Radio value="1">ثابت</Radio>
                      <Radio value="0">مردمی</Radio>
                    </HStack>
                  </RadioGroup>
                </FormControl>
              </HStack>

              <Divider /> */}

                {/* Map */}
                {/* <FormControl>
                <FormLabel fontWeight="bold">موقعیت مکانی روی نقشه</FormLabel>
                <MapWithAccordion setClickedPosition={setClickedPosition} clickedPosition={clickedPosition} />
              </FormControl> */}
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button
                variant="ghost"
                colorScheme="blackAlpha"
                mr={3}
                onClick={onCloseUploadImage}
              >
                بستن
              </Button>
              <Button
                backgroundColor="#0F172A"
                color="white"
                type="submit"
                isLoading={isMutatingPhoto}
              >
                ارسال
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      )}

      <Modal isOpen={isOpenCharge} onClose={onCloseCharge}>
        <ModalOverlay />
        <ModalContent as={"form"} onSubmit={handleSubmitCharge(submitCharge)}>
          <ModalHeader>{chargeType == 0 ? "خالی کردن" : "شارژ"}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Select {...registerCharge("charge")}>
              <option value={"nudity.lower_leg"}>
                nudity(انصاریفرد)پایین تنه
              </option>
              <option value={"nudity.upper_body"}>
                nudity(انصاریفرد)بالا تنه
              </option>
              <option value={"nudity.lower_body"}>
                nudity(انصاریفرد)میان تنه
              </option>
              <option value={"rokn_abadi_classifier.belly"}>
                classifire(رکن آبادی)شکم
              </option>
              <option value={"rokn_abadi_classifier.hand"}>
                classifire(رکن آبادی)دست آرنج
              </option>
              <option value={"rokn_abadi_classifier.arm"}>
                classifire(رکن آبادی)دست بازو
              </option>
              <option value={"rokn_abadi_classifier.leg"}>
                classifire(رکن آبادی)پا
              </option>
              <option value={"rokn_abadi_classifier.thigh"}>
                classifire(رکن آبادی)ران
              </option>
              <option value={"rokn_abadi_classifier.chest"}>
                classifire(رکن آبادی)سینه
              </option>

              <option value={"rokn_abadi_classifier.sangshoor_thigh"}>
                classifire(رکن آبادی)سنگشور ران
              </option>
              <option value={"rokn_abadi_classifier.sangshoor_shin"}>
                classifire(رکن آبادی)سنگشور ساق
              </option>
            </Select>
          </ModalBody>

          <ModalFooter as={HStack}>
            <Button
              mr={3}
              colorScheme="blue"
              variant={"ghost"}
              onClick={onCloseCharge}
            >
              بستن
            </Button>
            <Button colorScheme="blue" type="submit">
              ارسال
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </HStack>
  );
};

export default Headerpages;
