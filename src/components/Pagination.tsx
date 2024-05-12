import { Button, HStack, IconButton, Input, InputGroup, InputRightAddon, Spinner, Text } from '@chakra-ui/react';
import { IoArrowBackOutline, IoArrowForward, IoPlaySkipBackOutline, IoPlaySkipForwardOutline } from "react-icons/io5";
import convertToPersianNumber from './lib/convertPersianNumber';
import { useState } from 'react';
import { NumberParam, useQueryParams, withDefault } from 'use-query-params';
import { DebouncedInput } from './base/input';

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
    <HStack spacing={2} alignItems={'center'} justifyContent={'center'} backgroundColor={'white'} borderRadius={'5px'} p={'5px'} boxShadow='xl'>

      <IconButton
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        icon={<IoPlaySkipForwardOutline />}
        textColor={'white'}
        variant={'ghost'}
        color={'gray'}
        _hover={{ background: 'none' }}
      />
      <Text>صفحه</Text>
      {/* {showPages && pageNumbers.map((number) => (
        <Button
          key={number}
          textColor={'gray'}
          onClick={() => onPageChange(number)}
          backgroundColor={(currentPage === number) ? 'white' : 'gray.200'}
          color={(currentPage === number) ? 'black' : 'gray'}
          fontSize={'sm'}
        >
          {convertToPersianNumber(number)}
        </Button>
      ))} */}
      {/* {totalPages > 5 && <Text color={'white'} fontSize={'sm'}>..</Text>} */}
      {/* {totalPages > 5 && <Button
        key={Math.round(totalPages)}
        textColor={'white'}
        onClick={() => onPageChange(Math.round(totalPages))}
        w={'30px'}
        backgroundColor={(currentPage === Math.round(totalPages)) ? 'white' : '#404099'}
        color={(currentPage === Math.round(totalPages)) ? 'black' : 'white'}
        fontSize={'sm'}
      >
        {convertToPersianNumber(Math.round(totalPages))}
      </Button>} */}
      {/* <InputGroup w={'auto'}> */}
      <Input as={DebouncedInput} w={'60px'} value={filters?.page} textAlign={'center'} onChange={e => {
        setPage(e)
        setFilters({ page: e })
      }
      } backgroundColor={'white'} textColor={'black'} fontSize={'sm'} />
      {/* <InputRightAddon onClick={e => setFilters({ page: page })} cursor={'pointer'} fontSize={'sm'}>رفتن</InputRightAddon> */}
      {/* </InputGroup> */}
      <Text>از</Text>
      {totalPages ? <Text
        key={Math.round(totalPages)}
        textColor={'white'}
        onClick={() => onPageChange(Math.round(totalPages))}

        color={(currentPage === Math.round(totalPages)) ? 'black' : 'black'}
        fontSize={'sm'}
      >
        {convertToPersianNumber(Math.round(totalPages))}
      </Text> : <Spinner />}

      <IconButton
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        icon={<IoPlaySkipBackOutline />}
        textColor={'gray'}
        w={'30px'}
        variant={'ghost'}
        _hover={{ background: 'none' }}
        fontSize={'sm'}
      />

    </HStack>
  );
};

export default Pagination;