import { Button, HStack, IconButton, Input, Text } from "@chakra-ui/react";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import { DebouncedInput } from "./base/input";
import convertToPersianNumber from "./lib/convertPersianNumber";

const Pagination = ({
  currentPage,
  totalPages,
  totalCount,
  onPageChange,
  showPages = true,
  low = false,
  size = "md",
  arrowOnly = false,
  textSize = "14px"
}) => {
  const pageNumbers = [];

  if (!low) {
    if (currentPage >= 1) {
      pageNumbers.push(1);
    }

    for (let i = currentPage; i <= Math.min(currentPage + 2, totalPages); i++) {
      if (i !== 1 && i !== totalPages) {
        pageNumbers.push(i);
      }
    }

    if (!pageNumbers.includes(totalPages) && totalPages > 1) {
      pageNumbers.push(totalPages);
    }
  } else {
    for (
      let i = Math.max(1, currentPage - 1);
      i <= Math.min(totalPages, currentPage);
      i++
    ) {
      pageNumbers.push(i);
    }
  }

  return (
    totalPages != 0 &&
    totalCount && (
      <HStack
        spacing={2}
        alignItems={"center"}
        justifyContent={"center"}
        backgroundColor={"white"}
        mb={"5px"}
        p={"10px"}
        border={"1px"}
        borderColor={"blue.200"}
        w={"100%"}
        fontSize={textSize}
      >
        <Text ml={4} w={"130px"}>
          صفحه {convertToPersianNumber(currentPage) || 1} از {convertToPersianNumber(totalPages)}
        </Text>

        <IconButton
          size={size}
          bg={"blue.100"}
          color="blue.800"
          _hover={{ bg: "blue.200" }}
          onClick={() => onPageChange(currentPage - 1)}
          isDisabled={currentPage == 1}
          icon={<IoChevronForwardOutline />}
          fontSize={textSize}
          shadow={'sm'}
        />
        {showPages &&
          pageNumbers.map((number) => (
            <Button
              size={size}
              bg={currentPage === number ? "blue.800" : "blue.100"}
              color={currentPage === number ? "blue.100" : "blue.800"}
              _hover={{ bg: currentPage === number ? "blue.800" : "blue.200" }}
              key={number}
              onClick={() => onPageChange(number)}
              variant={"soft"}
              fontSize={textSize}
              shadow={'sm'}
            >
              {convertToPersianNumber(number)}
            </Button>
          ))}
        <IconButton
          size={size}
          bg={"blue.100"}
          color="blue.800"
          _hover={{ bg: "blue.200" }}
          onClick={() =>
            onPageChange(arrowOnly ? currentPage : currentPage + 1)
          }
          isDisabled={currentPage === totalPages}
          icon={<IoChevronBackOutline />}
          fontSize={textSize} shadow={'sm'}
        />
        <Input
          as={DebouncedInput}
          type="number"
          placeholder="صفحه..."
          w={"100px"}
          onChange={(e) => onPageChange(parseInt(e))}
          value={currentPage}
          debounce={1000}
          color={"#1D2939"}
          fontSize={textSize}
        />
        <HStack gap={6} mr={"20px"}>
          <Text fontWeight={"bold"}>
            تعداد کل:
          </Text>
          <Text>{convertToPersianNumber(totalCount)}</Text>
        </HStack>
      </HStack>
    )
  );
};

export default Pagination;
