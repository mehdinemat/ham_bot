import { Badge, Box, Button, Checkbox, FormControl, FormLabel, Grid, GridItem, HStack, IconButton, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Select, Switch, Table, TableContainer, Tbody, Td, Text, Th, Thead, Tr, useDisclosure, useToast, VStack } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'
import MainLayout from '../../components/ui/main-layout'
import { BooleanParam, useQueryParams, withDefault } from 'use-query-params'
import { Controller, useForm } from 'react-hook-form'
import { IoAdd, IoAlbumsOutline, IoArchiveOutline, IoCamera, IoCameraOutline, IoDocumentAttachOutline, IoEarth, IoPencil, IoPerson, IoPlayForward, IoPricetagOutline, IoPricetagsOutline, IoRemoveCircleOutline, IoSettings } from 'react-icons/io5'
import useSWR from 'swr'
import { getApi } from '../../components/lib/api'
import useMutation from 'swr/mutation'
import Pagination from '../../components/Pagination'
import { AiFillWechat, AiOutlineBank, AiOutlineTag } from 'react-icons/ai'
import { BsFillChatQuoteFill } from 'react-icons/bs'
import { FaCommentSms } from 'react-icons/fa6'
import useSWRMutation from 'swr/mutation'


const postRequest = (url, { arg }) => {
  const api = getApi();
  api.put(url, arg)
}

const Index = () => {

  const toast = useToast()

  const [page, setPage] = useState(1)
  const [roleEdit, setRoleEdit] = useState([])
  const [isAdmin, setIsAdmin] = useState([])

  const { data: dataSetting, isLoading: isLoadingSetting } = useSWR(`/v2/settings/`)
  const { trigger: triggerSetting, isMutating: isMutatingSetting } = useSWRMutation(`/v2/settings/`, postRequest, {
    onSuccess: () => {
      toast({
        title: 'موفق',
        description: "عملیات با موفقیت انجام شد",
        status: 'success',
        duration: 9000,
        isClosable: true,
      })
    }
  })
  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
  })

  const { register, setValue, getValues, handleSubmit, control } = useForm()


  useEffect(() => {

    setIsAdmin(localStorage.getItem('account_role'))

  }, [])

  const addSetting = (e) => {
    triggerSetting(e)
  }

  return (
    <MainLayout>
      <HStack colSpan={8} backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'} w={'100%'} height={'100vh'} overflowY={'scroll'} >
        <VStack marginRight={(filters?.menu && window.innerWidth > 900) ? '250px' : '50px'} transition={'.5s'} paddingY={'20px'} px={'20px'} sx={{ '::-webkit-scrollbar': { display: 'none' } }} w={'100%'} gap={'20px'} overflow={'auto'} justifyContent={'space-between'} minH={'90vh'} alignItems={'start'} >
          <VStack w={'100%'} alignItems={'start'} as={'form'} onSubmit={handleSubmit(addSetting)}>
            {
              dataSetting?.map((item) => (
                <VStack alignItems={'start'} w={'100%'} justifyContent={'space-between'} >
                  <VStack w={'100%'} alignItems={'start'}>
                    {item?.key?.split('>')?.[0] && <Text fontWeight={'bold'} fontSize={'25px'}>{item?.key?.split('>')?.[0]}</Text>}
                    {
                      item?.type == "duration" && <VStack pr={'10px'} w={'100%'} alignItems={'start'} >
                        <Text>{item?.label}: </Text>
                        <Input bgColor={'white'}  {...register(`${item?.key}`)} defaultValue={item?.value} w={'200px'} />
                      </VStack>
                    }
                    {
                      item?.type == "boolean" && <VStack pr={'10px'} w={'100%'} alignItems={'start'} >
                        <FormControl display='flex' alignItems='center' dir='ltr' w={'fit-content'} >

                          <Controller
                            name={item.key}
                            control={control}
                            defaultValue={item.value === "1" ? "1" : "0"} // normalize on load
                            render={({ field }) => (
                              <Switch
                                isChecked={field.value === "1"}         // UI shows ON if value === "1"
                                onChange={(e) => {
                                  const checked = e.target.checked;
                                  field.onChange(checked ? "1" : "0");  // store "1" or "0"
                                }}
                              />
                            )}
                          />
                          <FormLabel htmlFor='email-alerts' mb='0'>
                            :{item?.label}
                          </FormLabel>
                        </FormControl>
                      </VStack>
                    }
                  </VStack>

                </VStack>
              ))
            }
            <Button type='submit' bgColor='#0F172A' color={'white'}>ارسال</Button>

          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  )
}

export default Index
