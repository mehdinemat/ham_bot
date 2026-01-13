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
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Link,
  Stack,
  Text,
} from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useSWRMutation from "swr/mutation";
import { useNavigate } from "react-router-dom";
import { useToast } from "@chakra-ui/react";
import { getApi } from "../components/lib/api";
import { IoEye, IoEyeOff, IoPerson, IoPersonOutline } from "react-icons/io5";

const loginRequest = (url, { arg: { username, password } }) => {
  const api = getApi(); // getApi uses getConfig() safely
  return api.post(url, { username, password });
};

export default function Login() {
  const navigate = useNavigate();
  const toast = useToast();

  const [show, setShow] = useState(false);
  const [checked, setChecked] = useState(false);

  const {
    trigger: login,
    isMutating: isLogin,
    error,
    data,
  } = useSWRMutation(`v2/users/login`, loginRequest);

  const { register, setValue, getValues, handleSubmit } = useForm();

  useEffect(() => {
    if (data?.data?.token) {
      localStorage.setItem("tokencameratracker", data?.data?.token);
      localStorage.setItem("account_role", data?.data?.role);
      navigate("/archive");
    } else if (data) {
      toast({
        title: "خطا.",
        description: "نام کاربری یا رمز عبور اشتباست.",
        status: "warning",
        duration: 9000,
        isClosable: true,
      });
    }
  }, [data]);

  const handleSendForm = (e) => {
    login(e);
  };

  useEffect(() => {
    if (error) {
      toast({
        title: "خطا.",
        description: "نام کاربری یا رمز عبور اشتباست.",
        status: "error",
        duration: 9000,
        isClosable: true,
      });
    }
  }, [error]);

  return (
    <Box backgroundColor={"#e0e5ec"} backgroundSize={"cover"}>
      <Container
        py={{ base: "12", md: "24" }}
        px={{ base: "0", sm: "8" }}
        h={"100vh"}
      >
        <Stack
          spacing="2"
          as={Card}
          boxShadow="126.286px -10.4737px 60px rgb(190,195,207), -126.286px 10.4737px 60px rgb(255,255,255)"
          bgColor={"#e0e5ec"}
          padding={"20px"}
          borderRadius={"30px"}
        >
          <Stack spacing="6">
            <Stack
              spacing={{ base: "2", md: "3" }}
              textAlign="center"
              justifyContent={"center"}
              alignItems={"center"}
            >
              <IconButton
                icon={<IoPersonOutline fontSize={"40px"} />}
                borderRadius={"100%"}
                w={"100px"}
                h={"100px"}
                boxShadow="
        8px 8px 20px #bec3cf,
        -8px -8px 20px #ffffff,
        inset 0 0 0 #bec3cf,
        inset 0 0 0 #ffffff
      "
                _hover={{
                  boxShadow: `
          4px 4px 10px #bec3cf,
          -4px -4px 10px #ffffff,
          inset 2px 2px 5px #bec3cf,
          inset -2px -2px 5px #ffffff
        `,
                  transform: "scale(1.05)",
                  transition: "all 0.2s ease-in-out",
                }}
                bgColor={"#e0e5ec"}
              />
              <Heading color="#3d4468" fontSize={"28px"}>
                ورود به سامانه
              </Heading>
              <p style={{ color: "#9499b7", fontSize: "14px" }}>
                ثبت نام نکرده اید؟ <a href="#">ثبت نام</a>
              </p>
            </Stack>
          </Stack>
          <Box
            py={{ base: "0", sm: "8" }}
            px={{ base: "4", sm: "10" }}
            borderRadius={{ base: "none", sm: "xl" }}
          >
            <Stack
              as={"form"}
              spacing="6"
              onSubmit={handleSubmit(handleSendForm)}
            >
              <Stack spacing="5">
                <FormControl>
                  <FormLabel htmlFor="email" color="black">
                    نام کاربری
                  </FormLabel>
                  <Input
                    id="username"
                    type="text"
                    {...register("username")}
                    boxShadow="
        inset 8px 8px 16px #bec3cf,
        inset -8px -8px 16px #ffffff
      "
                    _focus={{
                      outline: "none",
                      boxShadow: `
          inset 4px 4px 8px #bec3cf,
          inset -4px -4px 8px #ffffff
        `,
                    }}
                    _hover={{
                      boxShadow: `
          inset 6px 6px 12px #bec3cf,
          inset -6px -6px 12px #ffffff
        `,
                    }}
                    background={"#e0e5ec"}
                    borderRadius={"15px"}
                    h={"50px"}
                    border={"none"}
                  />
                </FormControl>
                <FormControl>
                  <FormLabel htmlFor="email" color="black">
                    رمز عبور
                  </FormLabel>
                  <InputGroup>
                    <Input
                      id="password"
                      type={show ? "text" : "password"}
                      {...register("password")}
                      boxShadow="
        inset 8px 8px 16px #bec3cf,
        inset -8px -8px 16px #ffffff
      "
                      _focus={{
                        outline: "none",
                        boxShadow: `
          inset 4px 4px 8px #bec3cf,
          inset -4px -4px 8px #ffffff
        `,
                      }}
                      _hover={{
                        boxShadow: `
          inset 6px 6px 12px #bec3cf,
          inset -6px -6px 12px #ffffff
        `,
                      }}
                      background={"#e0e5ec"}
                      borderRadius={"15px"}
                      h={"50px"}
                      border={"none"}
                    />
                    <InputRightElement h="100%" w="50px">
                      <IconButton
                        aria-label={show ? "Hide password" : "Show password"}
                        icon={show ? <IoEye /> : <IoEyeOff />}
                        onClick={() => setShow(!show)}
                        borderRadius="full"
                        bg="#e0e5ec"
                        boxShadow="
            4px 4px 10px #bec3cf,
            -4px -4px 10px #ffffff
          "
                        _hover={{
                          boxShadow: `
              2px 2px 5px #bec3cf,
              -2px -2px 5px #ffffff
            `,
                          transform: "scale(1.05)",
                        }}
                        _active={{
                          boxShadow: `
              inset 4px 4px 8px #bec3cf,
              inset -4px -4px 8px #ffffff
            `,
                        }}
                      />
                    </InputRightElement>
                  </InputGroup>
                </FormControl>
              </Stack>
              <HStack justify="space-between">
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                    gap: "10px",
                    userSelect: "none",
                    fontSize: "16px",
                    color: "black",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setChecked(!checked)}
                    style={{ display: "none" }}
                  />
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "6px",
                      background: "#e0e5ec",
                      boxShadow: checked
                        ? "inset 3px 3px 8px #bec3cf, inset -3px -3px 8px #ffffff"
                        : "3px 3px 8px #bec3cf, -3px -3px 8px #ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.2s ease-in-out",
                    }}
                  >
                    {checked && (
                      <div
                        style={{
                          width: "10px",
                          height: "10px",
                          borderRadius: "2px",
                          background: "#666",
                        }}
                      />
                    )}
                  </div>
                  مرا بخاطر بسپار
                </label>
                <Button variant="text" size="sm" color="gray">
                  فراموشی رمز عبور؟
                </Button>
              </HStack>
              <Stack spacing="6">
                <Button
                  type="submit"
                  boxShadow="
        8px 8px 20px #bec3cf,
        -8px -8px 20px #ffffff
      "
                  _hover={{
                    boxShadow: `
          4px 4px 10px #bec3cf,
          -4px -4px 10px #ffffff
        `,
                    transform: "scale(1.03)",
                    transition: "all 0.2s ease-in-out",
                  }}
                  _active={{
                    boxShadow: `
          inset 8px 8px 16px #bec3cf,
          inset -8px -8px 16px #ffffff
        `,
                    transform: "scale(0.98)",
                  }}
                  bgColor={"#e0e5ec"}
                  borderRadius={"15px"}
                  h={"50px"}
                >
                  ورود
                </Button>
                <HStack></HStack>
              </Stack>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
