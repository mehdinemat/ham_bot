import { Button, HStack, Input, InputGroup, InputRightAddon, Text } from '@chakra-ui/react';
import { IoArrowBackOutline, IoArrowForward } from "react-icons/io5";
import convertToPersianNumber from './lib/convertPersianNumber';
import { useState } from 'react';
import { NumberParam, useQueryParams, withDefault } from 'use-query-params';

const Pagination = ({ currentPage, totalPages, onPageChange, showPages = true, limitPage }) => {
  const pageNumbers = [];
  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1)
  })
  const [page, setPage] = useState('')
  const maxPagesToShow = 5; // Adjust the number of pages to show

  for (let i = Math.max(1, currentPage - 2); i <= Math.min(totalPages, currentPage + 2); i++) {
    pageNumbers.push(i);
  }

  return (
    <HStack spacing={2} alignItems={'center'} justifyContent={'center'}  my={'20px'}>
      <Text ml={4} color={'white'} w={'100px'} whiteSpace={'nowrap'}>
        صفحه {convertToPersianNumber(currentPage)} از {convertToPersianNumber(Math.round(totalPages))}
      </Text>

      <Button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        backgroundColor={'#404099'}
        leftIcon={<IoArrowForward />}
        textColor={'white'}
        w={'130px'}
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
      {totalPages > 5 && <Text color={'white'}>..</Text>}
      {totalPages > 5 && <Button
        key={Math.round(totalPages)}
        textColor={'white'}
        onClick={() => onPageChange(Math.round(totalPages))}
        w={'130px'}
        backgroundColor={(currentPage === Math.round(totalPages)) ? 'white' : '#404099'}
        color={(currentPage === Math.round(totalPages)) ? 'black' : 'white'}

      >
        {convertToPersianNumber(Math.round(totalPages))}
      </Button>}
      {/* <Button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        backgroundColor={'#404099'}
        rightIcon={<IoArrowBackOutline />}
        textColor={'white'}
        w={'130px'}
      >
        بعدی
      </Button> */}
      <InputGroup>
        <Input w={'60px'} onChange={e => setPage(e.target.value)} backgroundColor={'white'} textColor={'black'} />
        <InputRightAddon onClick={e => setFilters({ page: page })} cursor={'pointer'}>رفتن</InputRightAddon>
      </InputGroup>
    </HStack>
  );
};

export default Pagination;