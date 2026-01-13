import {
  Badge,
  Box,
  Button,
  Center,
  Flex,
  Grid,
  GridItem,
  HStack,
  Icon,
  IconButton,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
  useDisclosure,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { IoAdd, IoPencil, IoTrash } from "react-icons/io5";
import AddMessageModal from "./addMessageModal";
import useSWR from "swr";
import { useEffect, useState } from "react";
import { getApi } from "../lib/api";
import { useForm } from "react-hook-form";
import useSWRMutation from "swr/mutation";
import convertToPersianNumber from "../lib/convertPersianNumber";
import moment from "jalali-moment";

const postRequest = (url, { arg }) => {
  const api = getApi();
  return api.post(url, arg);
};
const deleteRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi();
  return api.delete(url + `/${id}`, data);
};

const SmsModal = ({
  isOpen,
  onClose,
  onOpen,
  items,
  setFilters,
  filters,
  smsPage = false,
}) => {
  const toast = useToast();

  const [textSelected, setTextSelected] = useState(0);
  const [editSelected, setEditSelected] = useState("");

  const { register, setValue, handleSubmit } = useForm("");

  const { data: dataTextList } = useSWR(`/v2/agent_manager/notification_text`);

  const {
    trigger: triggerAddSmsText,
    isLoading,
    isMutating,
  } = useSWRMutation(`/v2/agent_manager/notification`, postRequest, {
    onSuccess: () => {
      toast({
        title: "موفقیت",
        description: "متن با موفقیت ثبت شد",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
      onClose();
      reset();
    },
  });
  const { trigger: triggerDeleteSmsText, isLoading: isLoadingDeleteSmsText } =
    useSWRMutation(`/v2/agent_manager/notification_text`, deleteRequest, {
      onSuccess: () => {
        toast({
          title: "موفقیت",
          description: "متن با موفقیت حذف شد",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
        reset();
      },
    });

  const {
    isOpen: isOpenAddMessage,
    onOpen: onOpenAddMessage,
    onClose: onCloseAddMessage,
  } = useDisclosure();

  const bg = useColorModeValue("white", "white");
  const hoverBg = useColorModeValue("gray.100", "gray.700");
  const senderBg = useColorModeValue("blue.500", "blue.400");
  const receiverBg = useColorModeValue("gray.200", "gray.600");

  const handleSendSms = (e) => {
    const payload = {
      notification_text: dataTextList?.data?.[textSelected]?.text,
    };

    if (smsPage) {
      payload.bina_agent_id = filters?.stream_selected;
    } else {
      payload.bina_live_stream_id = filters?.stream_selected;
    }
    console.log(payload, filters);
    triggerAddSmsText(payload);
  };

  const handleRemoveText = (id) => {
    triggerDeleteSmsText({ id });
  };

  const handleEditText = (item) => {
    setEditSelected(item);
    onOpenAddMessage();
  };
  useEffect(() => {
    if (!isOpenAddMessage) {
      setEditSelected("");
    }
  }, [isOpenAddMessage]);

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        motionPreset="slideInBottom"
        isCentered
        size={"4xl"}
      >
        <ModalOverlay />
        <ModalContent as={"form"} onSubmit={handleSubmit(handleSendSms)}>
          <ModalHeader>ارسال پیامک</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Grid templateColumns="repeat(3, 1fr)" gap={6}>
              <GridItem colSpan={"1"}>
                <Box
                  bg={bg}
                  p={4}
                  rounded="lg"
                  boxShadow="md"
                  border="1px solid"
                  borderColor={useColorModeValue("gray.200", "gray.600")}
                  minH="400px"
                  h={"400px"}
                  overflowY="auto"
                >
                  <VStack spacing={3} align="stretch">
                    {dataTextList?.data?.map((text, index) => (
                      <Flex
                        key={text.id}
                        p={"2px"}
                        borderRadius={"15px"}
                        bg={"whiteAlpha.50"}
                        border="1px solid"
                        borderColor={useColorModeValue("gray.200", "gray.600")}
                        _hover={{ bg: hoverBg, cursor: "pointer" }}
                        direction="column"
                        shadow={"sm"}
                        onClick={(e) => setTextSelected(index)}
                      >
                        <VStack
                          bgColor={"gray.100"}
                          borderRadius={"15px"}
                          p={"10px"}
                          w={"100%"}
                          alignItems={"start"}
                        >
                          <Text fontSize="sm" noOfLines={2} color="gray.700">
                            {text.text}
                          </Text>
                          <HStack w={"100%"} justifyContent={"end"}>
                            <Icon
                              as={IoPencil}
                              onClick={(e) => handleEditText(text)}
                              borderRadius={"12px"}
                            />
                            <Icon
                              as={IoTrash}
                              onClick={(e) => handleRemoveText(text?.id)}
                              borderRadius={"12px"}
                            />
                          </HStack>
                        </VStack>

                        {/* {sms.unread && (
                        <Badge colorScheme="blue" mt={2} width="fit-content">
                          Unread
                        </Badge>
                      )} */}
                      </Flex>
                    ))}
                  </VStack>
                </Box>
              </GridItem>

              <VStack
                w={"100%"}
                h={"100%"}
                as={GridItem}
                colSpan={2}
                alignItems={"end"}
              >
                <Button
                  rightIcon={<IoAdd />}
                  onClick={onOpenAddMessage}
                  borderRadius={"12px"}
                >
                  افزودن متن
                </Button>
                {dataTextList?.data?.[textSelected]?.text ? (
                  <VStack
                    bg={senderBg}
                    color={"white"}
                    alignItems={"start"}
                    justifyContent={"space-between"}
                    px={5}
                    py={3}
                    /* BIG radius for stronger bubble look */
                    borderRadius="15px"
                    /* Speech-bubble corner */
                    borderBottomRightRadius={"5px"}
                    borderBottomLeftRadius={"35px"}
                    boxShadow="sm"
                    w={"100%"}
                    h={"100%"}
                  >
                    <Text>{dataTextList?.data?.[textSelected]?.text}</Text>

                    <Text fontSize="xs" textAlign="right" opacity={0.7} mt={1}>
                      {convertToPersianNumber(
                        moment(
                          dataTextList?.data?.[textSelected]?.created_at
                        ).format("HH:mm:ss_jYYYY/jM/jD")
                      )}
                    </Text>
                  </VStack>
                ) : (
                  <Center w={"100%"} h={"100%"}>
                    {" "}
                    <Text fontSize={"25px"}>متنی موجود نیست!</Text>
                  </Center>
                )}
              </VStack>
            </Grid>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              بستن
            </Button>
            <Button colorScheme="blue" type="submit" isLoading={isMutating}>
              ارسال
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      <AddMessageModal
        isOpen={isOpenAddMessage}
        onOpen={onOpenAddMessage}
        onClose={onCloseAddMessage}
        edited={editSelected}
      />
    </>
  );
};

export default SmsModal;
