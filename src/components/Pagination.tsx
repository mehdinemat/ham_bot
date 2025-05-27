import { Button, HStack, IconButton, Input, InputGroup, InputRightAddon, Spinner, Tag, Text } from '@chakra-ui/react';
import { IoArrowBackOutline, IoArrowForward, IoPlaySkipBackOutline, IoPlaySkipForwardOutline } from "react-icons/io5";
import convertToPersianNumber from './lib/convertPersianNumber';
import { useState } from 'react';
import { NumberParam, useQueryParams, withDefault } from 'use-query-params';
import { DebouncedInput } from './base/input';
import { IoIosSend } from "react-icons/io";

const Pagination = ({ currentPage, totalPages, onPageChange, showPages = true, limitPage, hasSend = false }) => {
  const pageNumbers = [];
  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1)
  })
  const [page, setPage] = useState('')
  const maxPagesToShow = 5;

  for (let i = Math.max(1, currentPage - 2); i <= Math.min(totalPages, currentPage + 2); i++) {
    pageNumbers.push(i);
  }

  return (
    <HStack spacing={2} alignItems={'center'} justifyContent={'center'} backgroundColor={'white'} borderRadius={'5px'} p={'5px'} border={'1px'}borderColor={'gray.200'}>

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

      <Input as={DebouncedInput} w={'60px'} value={filters?.page} textAlign={'center'} onChange={e => {
        setPage(e)
        setFilters({ page: e })
      }
      } backgroundColor={'white'} textColor={'black'} fontSize={'sm'} />

      <Text>از</Text>
      <Text
        key={Math.round(totalPages)}
        textColor={'white'}
        onClick={() => onPageChange(Math.round(totalPages))}

        color={(currentPage === Math.round(totalPages)) ? 'black' : 'black'}
        fontSize={'sm'}
      >
        {totalPages ? convertToPersianNumber(Math.round(totalPages)) : <Tag>-</Tag>}
      </Text>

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
      <Button rightIcon={<IoIosSend />}>ارسال</Button>
    </HStack>

  );
};

export default Pagination;