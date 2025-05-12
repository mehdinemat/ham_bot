import {
  Box,
  Button,
  Card,
  Checkbox,
  Container,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Link,
  Stack,
  Text
} from '@chakra-ui/react'
import axios from 'axios'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import useSWRMutation from 'swr/mutation'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@chakra-ui/react'
import { getApi } from '../components/lib/api'


const loginRequest = (url, { arg: { username, password } }) => 
  {
    const api = getApi(); // getApi uses getConfig() safely
    return api.post( url, { username, password })
  }

export default function Login() {
  const navigate = useNavigate();
  const toast = useToast()

  const { trigger: login, isMutating: isLogin, error, data } = useSWRMutation(`v2/users/login`, loginRequest )


  const { register, setValue, getValues, handleSubmit } = useForm()

  useEffect(() => {
    if (data?.data?.token) {
      localStorage.setItem('tokencameratracker', data?.data?.token)
      localStorage.setItem('account_role', data?.data?.role)
      navigate("/archive");
    } else if (data) {
      toast({
        title: 'خطا.',
        description: "نام کاربری یا رمز عبور اشتباست.",
        status: 'warning',
        duration: 9000,
        isClosable: true,
      })
    }
  }, [data])

  const handleSendForm = (e) => {
    login(e)
  }

  return (
    <Box backgroundColor={'#f1f5f9'} backgroundImage={'../../public/Group.png'} backgroundSize={'cover'}>
      <Container py={{ base: '12', md: '24' }} px={{ base: '0', sm: '8' }} h={'100vh'} >
        <Stack spacing="8" as={Card} >
          <Stack spacing="6">
            <Stack spacing={{ base: '2', md: '3' }} textAlign="center">
              <Heading size={{ base: 'xs', md: 'sm' }} color="white">ورود به اکانت</Heading>
              <Text color="black">
                ثبت نام نکرده اید؟ <Link href="#">ثبت نام</Link>
              </Text>
            </Stack>
          </Stack>
          <Box
            py={{ base: '0', sm: '8' }}
            px={{ base: '4', sm: '10' }}
            boxShadow={{ base: 'none', sm: 'md' }}
            borderRadius={{ base: 'none', sm: 'xl' }}
          >
            <Stack as={'form'} spacing="6" onSubmit={handleSubmit(handleSendForm)}>
              <Stack spacing="5">
                <FormControl>
                  <FormLabel htmlFor="email" color="black">نام کاربری</FormLabel>
                  <Input id="username" type="text" {...register('username')} color={'black'} />
                </FormControl>
                <FormControl>
                  <FormLabel htmlFor="email" color="black">رمز عبور</FormLabel>
                  <Input id="password" type="password" {...register('password')} color={'black'} />
                </FormControl>
              </Stack>
              <HStack justify="space-between">
                <Checkbox defaultChecked color="black">مرا بخاطر بسپار</Checkbox>
                <Button variant="text" size="sm" color="black">
                  فراموشی رمز عبور؟
                </Button>
              </HStack>
              <Stack spacing="6">
                <Button type='submit'>ورود</Button>
                <HStack>
                </HStack>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  )
}