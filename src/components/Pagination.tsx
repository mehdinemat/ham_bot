import { Button, HStack, Text } from '@chakra-ui/react';
import { IoArrowBackOutline, IoArrowForward } from "react-icons/io5";
import convertToPersianNumber from './lib/convertPersianNumber';

const Pagination = ({ currentPage, totalPages, onPageChange, showPages = true, limitPage }) => {
  const pageNumbers = [];
  const maxPagesToShow = 5; // Adjust the number of pages to show

  for (let i = Math.max(1, currentPage - 2); i <= Math.min(totalPages, currentPage + 2); i++) {
    pageNumbers.push(i);
  }

  return (
    <HStack spacing={2} justify="start" >
      <Text ml={4} color={'white'}>
        صفحه {convertToPersianNumber(currentPage)} از {convertToPersianNumber(Math.round(totalPages))}
      </Text>

      <Button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        backgroundColor={'#404099'}
        leftIcon={<IoArrowForward />}
        textColor={'white'}
      >
        قبلی
      </Button>
      {showPages && pageNumbers.map((number) => (
        <Button
          key={number}
          textColor={'white'}
          onClick={() => onPageChange(number)}
          backgroundColor={(currentPage === number) ? 'white' : '#404099'}
          color={(currentPage === number) ? 'black' : 'white'}

        >
          {convertToPersianNumber(number)}
        </Button>
      ))}
      <Text color={'white'}>..</Text>
      <Button
        key={Math.round(totalPages)}
        textColor={'white'}
        onClick={() => onPageChange(Math.round(totalPages))}
        backgroundColor={(currentPage === Math.round(totalPages)) ? 'white' : '#404099'}
        color={(currentPage === Math.round(totalPages)) ? 'black' : 'white'}

      >
        {convertToPersianNumber(Math.round(totalPages))}
      </Button>
      <Button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        backgroundColor={'#404099'}
        rightIcon={<IoArrowBackOutline />}
        textColor={'white'}
      >
        بعدی
      </Button>
    </HStack>
  );
};

export default Pagination;