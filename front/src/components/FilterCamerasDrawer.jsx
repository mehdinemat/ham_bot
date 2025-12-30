import {
  Badge,
  Box,
  Checkbox,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  HStack,
  Icon,
  Input,
  InputGroup,
  InputRightElement,
  Spinner,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { IoCameraOutline, IoSearch } from "react-icons/io5";
import { keyframes } from "@emotion/react";
import { GiCctvCamera } from "react-icons/gi";
import { FaPerson } from "react-icons/fa6";

const ripple = keyframes`
  0% { transform: scale(0.8); opacity: 1; }
  70% { transform: scale(2.5); opacity: 0; }
  100% { opacity: 0; }
`;

function FilterCamerasDrawer({
  isOpen,
  onClose,
  filters,
  setFilters,
  dataCameraStream,
  isLoading,
  dataLength,
}) {
  const handleChange = (item, index) => {
    if (filters?.camera_selected == item?.id) {
      setFilters({
        camera_selected: undefined,
        number_camera: undefined,
      });
    } else {
      setFilters({
        camera_selected: item?.id,
        number_camera: index + 1,
      });
    }
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} size={"md"} placement="left">
      <DrawerOverlay />
      <DrawerContent>
        <DrawerHeader>
          <DrawerCloseButton />
        </DrawerHeader>
        <DrawerBody>
          <VStack
            w="100%"
            spacing={2}
            align="stretch"
            height={"calc(100vh - 42px)"}
            overflowY="auto"
            pb={"60px"}
            padding={"10px"}
          >
            <HStack>
              <InputGroup>
                <Input
                  placeholder="جست و جو..."
                  onChange={(e) => setFilters({ search: e.target.value })}
                  value={filters?.search}
                  bg="gray.50"
                  borderRadius="md"
                  _placeholder={{ color: "gray.500" }}
                />
                <InputRightElement>
                  <IoSearch color="gray" />
                </InputRightElement>
              </InputGroup>
            </HStack>
            <HStack w={"100%"} alignItems={"start"}>
              <Text color={"gray"}>تعداد دوربین:</Text>
              <Text fontWeight={"bold"} color={"gray"}>
                {dataLength || dataCameraStream?.total}
              </Text>
            </HStack>
            {/* Camera List */}
            {isLoading ? (
              <Spinner />
            ) : (
              <VStack align="stretch">
                {dataCameraStream?.data?.map((item, index) => (
                  <Box
                    key={item?.id}
                    p={4}
                    borderRadius={"20px"}
                    bg={
                      filters?.camera_selected == item?.id ? "blue.50" : "white"
                    }
                    borderWidth={1}
                    borderColor={
                      filters?.camera_selected == item?.id
                        ? "blue.300"
                        : "gray.300"
                    }
                    cursor="pointer"
                    _hover={{ bg: "gray.50", shadow: "sm" }}
                    onClick={() => handleChange(item, index)}
                  >
                    <HStack spacing={4}>
                      <Checkbox
                        colorScheme="blue"
                        isChecked={filters?.camera_selected == item?.id}
                        onChange={(e) => {
                          if (e.target.checked)
                            setFilters({
                              camera_selected: item?.id,
                              number_camera: index + 1,
                            });
                        }}
                        pointerEvents={
                          filters?.camera_selected !== item?.id
                            ? "none"
                            : "auto"
                        }
                        size={"lg"}
                      />
                      <VStack align="start" spacing={1} w={"100%"}>
                        <HStack w={"100%"} justifyContent={"space-between"}>
                          <HStack gap={"2px"}>
                            {item?.province && (
                              <HStack gap={0}>
                                <Badge shadow={"sm"}>{item?.province}</Badge>
                                <Text>-</Text>
                              </HStack>
                            )}
                            <Badge shadow={"sm"}>{item?.city}</Badge>
                            <Text>-</Text>
                            <Badge shadow={"sm"}>
                              {item?.leader_group?.label}
                            </Badge>
                          </HStack>
                          <HStack>
                            <Badge
                              shadow={"sm"}
                              colorScheme={item?.is_stat_ok ? "green" : "red"}
                            >
                              ai
                            </Badge>
                            <Badge
                              shadow={"sm"}
                              colorScheme={
                                item?.is_stream_manager_ok ? "green" : "red"
                              }
                            >
                              hls
                            </Badge>
                          </HStack>
                        </HStack>
                        <HStack spacing={1}>
                          <Icon
                            as={IoCameraOutline}
                            color="gray.800"
                            fontSize={"20px"}
                          />
                          <Text
                            fontSize="md"
                            color="gray.600"
                            fontWeight={"bold"}
                          >
                            {item?.name_1}
                          </Text>
                          (
                          <Text
                            fontSize="md"
                            color="gray.600"
                            fontWeight={"bold"}
                          >
                            ( شناسه:{item?.id})
                          </Text>
                          )
                        </HStack>
                        <HStack w={"100%"} justifyContent={"space-between"}>
                          {" "}
                          <HStack w={"100%"}>
                            {item?.is_good ? (
                              <Badge colorScheme="green" shadow={"sm"}>
                                مناسب
                              </Badge>
                            ) : (
                              <Badge colorScheme="green" shadow={"sm"}>
                                نامناسب
                              </Badge>
                            )}
                            <Wrap>
                              <Badge
                                as={WrapItem}
                                shadow={"sm"}
                                whiteSpace={"normal"}
                                w={"fit-content"}
                              >
                                {item?.explain?.label}
                              </Badge>
                            </Wrap>
                          </HStack>
                          <HStack gap={"20px"}>
                            {item?.kind == "0" ? (
                              <Icon
                                as={GiCctvCamera}
                                fontSize={"20px"}
                                transform="scaleX(-1)"
                              />
                            ) : (
                              <Icon as={FaPerson} fontSize={"20px"} />
                            )}
                            <Box position="relative" ml={"12px"}>
                              <Box
                                position="absolute"
                                top="50%"
                                left="50%"
                                transform="translate(-50%, -50%)"
                                w="10px"
                                h="10px"
                                bg={
                                  item?.is_stream_manager_ok ? "green" : "red"
                                }
                                borderRadius="full"
                                zIndex={2}
                              />
                              <Box
                                position="absolute"
                                left={"-5px"}
                                top={"-5px"}
                                transform="translate(-50%, -50%)"
                                w="10px"
                                h="10px"
                                border={`2px solid ${
                                  item?.is_stream_manager_ok ? "green" : "red"
                                }`}
                                borderRadius="full"
                                animation={`${ripple} 2s infinite ease-out`}
                              />
                            </Box>
                          </HStack>
                        </HStack>
                      </VStack>
                    </HStack>
                  </Box>
                ))}
              </VStack>
            )}
          </VStack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}

export default FilterCamerasDrawer;
