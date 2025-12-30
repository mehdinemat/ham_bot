import {
  Button,
  Card,
  IconButton,
  Table,
  TableContainer,
  Tbody,
  Td,
  Th,
  Thead,
  Tooltip,
  Tr,
  VStack,
} from "@chakra-ui/react";
import { IoIosRefresh } from "react-icons/io";
import { FaRegFilePdf } from "react-icons/fa6";
import Pagination from "../Pagination2";
import moment from "jalali-moment";
import convertToPersianNumber from "../lib/convertPersianNumber";

const Pdf = ({ data, filters, setFilters, trigger, isMutating }) => {
  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber });
  };

  const handleRefresh = () => {
    trigger();
  };

  return (
    <VStack w={"100%"} pt={"30px"} px={"20px"} alignItems={"start"}>
      <Button
        backgroundColor={"#0F172A"}
        color={"white"}
        borderRadius={"10px"}
        leftIcon={<IoIosRefresh />}
        onClick={() => handleRefresh()}
        isLoading={isMutating}
      >
        دریافت داده جدید
      </Button>
      <Card
        w={"100%"}
        shadow={"none"}
        borderRadius={"15px"}
        border={"1px"}
        borderColor={"gray.300"}
      >
        <TableContainer w={"100%"}>
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>ردیف</Th>
                <Th>تاریخ ساخت</Th>
                <Th></Th>
              </Tr>
            </Thead>
            <Tbody>
              {data?.data?.map((item, index) => (
                <Tr key={item?.id}>
                  <Td>{(filters?.page - 1) * 10 + (index + 1)}</Td>
                  <Td>
                    {" "}
                    {convertToPersianNumber(
                      moment(item?.created_at).format("HH:mm:ss_jYYYY/jM/jD")
                    )}
                  </Td>
                  <Td>
                    <Tooltip label="دانلود pdf">
                      <IconButton
                        icon={<FaRegFilePdf />}
                        onClick={() => window.open(item?.address, "_blank")}
                      />
                    </Tooltip>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </TableContainer>
      </Card>
      <Pagination
        currentPage={parseInt(filters?.page)}
        totalPages={Math.ceil(data?.count / 10)}
        onPageChange={handlePageChange}
        totalCount={data?.count}
        textSize="13px"
      />
    </VStack>
  );
};

export default Pdf;
