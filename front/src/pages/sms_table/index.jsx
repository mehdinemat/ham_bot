import {
  Badge,
  Box,
  Button,
  Card,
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
  TableCaption,
  TableContainer,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tooltip,
  Tr,
  useColorModeValue,
  useDisclosure,
  useToast,
  VStack,
} from "@chakra-ui/react";
import MainLayout from "../../components/ui/main-layout";
import {
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import useSWR from "swr";
import Pagination from "../../components/Pagination2";
import { IoRefresh } from "react-icons/io5";
import useSWRMutation from "swr/mutation";
import { getApi } from "../../components/lib/api";
import GridTable from "../../components/table/gridTable";
import SubLayout from "../../components/ui/sub-layout";
import SubSms from "../../components/ui/sub-sms";
import FilterDrawer from "../../components/FilterDrawer";
import Headerpages from "../../components/Headerpages";
import DateRangeFilter from "../../components/ui/DateRangeFilter";
import { useState } from "react";
import persian from "react-date-object/calendars/persian";
import DateObject from "react-date-object";
import moment from "jalali-moment";
import convertToPersianNumber from "../../components/lib/convertPersianNumber";
import { RiMessage2Line } from "react-icons/ri";
import SmsModal from "../../components/sms/smsModal";
import { filter } from "lodash";
import { AiOutlineFilter } from "react-icons/ai";

const postRequest = (url, { arg: { id, ...data } }) => {
  const api = getApi();
  return api.post(url + `${id}`);
};

const trans = {
  report: "روزانه",
  feedback: "بازخورد",
  online: "آنلاین",
};

const Index = () => {
  const toast = useToast();

  const buttonBg = useColorModeValue("#0F172A", "#1A202C");

  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const { isOpen, onOpen, onClose } = useDisclosure();

  const today = new DateObject({ calendar: persian });
  const oneMinuteLater = today.add(2, "minutes");
  const weekAgo = new DateObject(today).subtract(7, "days");

  const [fromDate, setFromDate] = useState(weekAgo);
  const [toDate, setToDate] = useState(oneMinuteLater);

  const {
    isOpen: isOpenFilter,
    onOpen: onOpenFilter,
    onClose: onCloseFilter,
  } = useDisclosure();

  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    page: withDefault(NumberParam, 1),
    sms_type: withDefault(StringParam, "all"),
    stream_selected: withDefault(StringParam, ""),
  });

  const {
    data: dataNotif,
    isLoading,
    mutate,
  } = useSWR(
    `/v2/agent_manager/notification?page=${filters?.page}&start_datetime=${dateRange?.from}&end_datetime=${dateRange?.to}&kind=${filters?.sms_type}`
  );

  const { trigger: triggerRefresh } = useSWRMutation(
    `/v2/agent_manager/check_delivery/`,
    postRequest,
    {
      onSuccess: () => {
        mutate();
      },
    }
  );

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber });
  };

  const handleRefreshStatus = (id) => {
    triggerRefresh({ id });
  };

  const handleDateChange = (range) => {
    console.log(range);
    setDateRange(range);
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
        <FilterDrawer
          isOpen={isOpenFilter}
          onClose={onCloseFilter}
          title={"گزارشات پیامکی"}
          sidebar={<SubSms setFilters={setFilters} filters={filters} />}
        />

        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          px={"20px"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"0px"}
          justifyContent={"start"}
          mt={window.innerWidth > 1600 ? "0px" : "0px"}
          height={"100vh"}
        >
          <HStack w={"100%"}>
            <DateRangeFilter
              onDateChange={handleDateChange}
              setToDate={setToDate}
              toDate={toDate}
              setFromDate={setFromDate}
              fromDate={fromDate}
              weekAgo={weekAgo}
              today={today}
              stop={false}
            />
            <IconButton
              icon={<AiOutlineFilter fontSize="20px" />}
              variant="solid"
              color="white"
              bg={buttonBg}
              onClick={onOpenFilter}
              _hover={{ bg: "blue.700" }}
            />
          </HStack>
          <VStack
            padding={"15px"}
            pt={"5px"}
            w={"100%"}
            alignItems={"start"}
            gap={"20px"}
            display={{ base: "none", lg: "flex" }}
          >
            <TableContainer w={"100%"} as={Card}>
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>ردیف</Th>
                    <Th>ارسال کننده</Th>
                    <Th>دریافت کننده</Th>
                    <Th>متن پیام</Th>
                    <Th>تاریخ</Th>
                    <Th>نوع پیام</Th>
                    <Th>وضعیت</Th>
                    <Th></Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {dataNotif?.data?.map((item, index) => (
                    <Tr>
                      <Td>{(filters?.page - 1) * 10 + (index + 1)}</Td>
                      <Td>
                        <Badge colorScheme="yellow" shadow={"sm"}>
                          {item?.owner == "operator"
                            ? "اپراتور"
                            : item?._bina_agent}
                        </Badge>
                      </Td>
                      <Td>
                        <Badge colorScheme="green" shadow={"sm"}>
                          {item?.owner != "operator"
                            ? "اپراتور"
                            : item?._bina_agent}
                        </Badge>
                      </Td>
                      <Td whiteSpace={"normal"} w={"300px"}>
                        {item?.feedback}
                      </Td>

                      <Td>
                        {" "}
                        {convertToPersianNumber(
                          moment(item?.created_at).format(
                            "HH:mm:ss_jYYYY/jM/jD"
                          )
                        )}
                      </Td>
                      <Td>{trans?.[item?.kind]}</Td>
                      <Td>
                        <Badge
                          colorScheme={
                            item?.notification_delivery_status == "رسیده"
                              ? "blue"
                              : "yellow"
                          }
                          shadow={"sm"}
                        >
                          {item?.notification_delivery_status}
                        </Badge>
                      </Td>
                      <Td>
                        {item?.owner != "operator" && (
                          <Tooltip label="ارسال پیامک">
                            <IconButton
                              ml={"10px"}
                              icon={<RiMessage2Line />}
                              onClick={(e) => {
                                setFilters({
                                  stream_selected: item?.bina_agent_id,
                                });
                                onOpen();
                              }}
                            />
                          </Tooltip>
                        )}
                        <Tooltip label="به روزرسانی وضعیت">
                          <IconButton
                            icon={<IoRefresh />}
                            onClick={(e) =>
                              handleRefreshStatus(item?.message_id)
                            }
                          />
                        </Tooltip>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
            <Pagination
              currentPage={parseInt(filters?.page)}
              totalPages={Math.ceil(dataNotif?.total_count / 10)}
              onPageChange={handlePageChange}
              totalCount={dataNotif?.total_count}
              textSize="13px"
            />
          </VStack>
        </VStack>
        <SmsModal
          isOpen={isOpen}
          onClose={onClose}
          filters={filters}
          setFilters={setFilters}
          smsPage={true}
        />
      </HStack>
    </MainLayout>
  );
};

export default Index;
