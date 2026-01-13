import {
  Box,
  Button,
  Center,
  Container,
  HStack,
  IconButton,
  Image,
  Input,
  Text,
  useToast,
  VStack,
} from "@chakra-ui/react";
import React from "react";
import { useForm } from "react-hook-form";
import useSWRMutation from "swr/mutation";
import api from "../components/lib/api";
import { useNavigate } from "react-router-dom";

const postRequest = (url, { arg }) => {
  return api.post(url, arg);
};

const Login = () => {
  const toast = useToast();

  const navigate = useNavigate();

  const { register: registerLogin, handleSubmit: handleSubmitLogin } =
    useForm();

  const { trigger: triggerLogin, isMutating: isMutatingLogin } = useSWRMutation(
    `/user/auth/login`,
    postRequest,
    {
      onSuccess: (data) => {
        console.log();
        if (data?.data?.status) {
          toast({
            title: "ورود",
            status: "success",
            duration: 9000,
            isClosable: true,
          });
          localStorage.setItem("token", data?.data?.data?.access_token);
          navigate("/");
        } else {
          toast({
            title: "",
            status: "error",
            description: data?.data?.message,
            duration: 9000,
            isClosable: true,
          });
        }
      },
    }
  );
  const loginUser = (e) => {
    triggerLogin(e);
  };

  const handleClickLink = (link) => {
    navigate(link);
  };

  const handleClickBack = () => {
    navigate("/");
  };

  return (
    <Container
      maxW="100%"
      padding={0}
      height={"100vh"}
      bgColor={"#323753"}
      position={"relative"}
    >
      <Image
        src="/header_bg2.png"
        width="200%"
        height="150vh"
        position="absolute"
        objectFit="cover"
        filter="blur(20px)" // <-- blur the image
      />
      <Center height={"100vh"}>
        <form
          onSubmit={handleSubmitLogin(loginUser)}
          style={{
            backgroundColor: "#1D273399",
            borderRadius: "77px",
            padding: "30px",
            boxShadow: `
          23px 37px 95px 0px #0000001A,
          90px 148px 173px 0px #00000017,
          203px 333px 234px 0px #0000000D,
          360px 593px 250px 0px #00000003,
          563px 926px 250px 0px #00000000
        `,
          }}
        >
          <Box as={VStack} w={"min-content"}>
            <HStack alignItems={"center"} justifyContent={"start"} w={"100%"}>
              <IconButton
                icon={
                  <svg
                    width="21"
                    height="18"
                    viewBox="0 0 21 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.588798 8.66557H19.5889C19.5888 8.18988 19.3998 7.73369 19.0636 7.39722L12.2552 0.588837M12.2552 16.7423L19.0636 9.93392C19.3994 9.59725 19.5879 9.14109 19.5877 8.66557"
                      stroke="#9BA9FF"
                      stroke-width="1.17767"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                }
                variant={"ghost"}
                onClick={(e) => handleClickBack()}
              />
              <Image src="/login_logo.png" w={"70px"} h={"65px"} />
            </HStack>
            {/* <Text>OWN</Text> */}
            <VStack w={"100%"} alignItems={"start"}>
              <Text fontSize={"14px"} color={"#93BFCC"} pr={"20px"} mt={"30px"}>
                شماره تماس
              </Text>
              <Input
                bgColor={"#243D8499"}
                borderRadius={"20px"}
                w={"384px"}
                height={"70px"}
                border={"none"}
                color={"white"}
                {...registerLogin("phone_number")}
              />
            </VStack>
            <VStack w={"100%"} alignItems={"start"}>
              <Text fontSize={"14px"} color={"#93BFCC"} pr={"20px"}>
                کلمه عبور
              </Text>
              <Input
                type="password"
                bgColor={"#243D8499"}
                borderRadius={"20px"}
                w={"384px"}
                height={"70px"}
                border={"none"}
                color={"white"}
                {...registerLogin("password")}
              />
            </VStack>
            <HStack
              w={"100%"}
              justifyContent={"space-between"}
              paddingX={"20px"}
              mt={"10px"}
            >
              <Text
                color={"#93BFCC"}
                fontSize={"14px"}
                onClick={(e) => handleClickLink("/register")}
                cursor={"pointer"}
                fontWeight={"700"}
              >
                فراموشی رمز عبور
              </Text>
              <Text color={"#93BFCC"} fontSize={"14px"} fontWeight={"700"}>
                ثبت نام جدید
              </Text>
            </HStack>
            <Button
              w={"100%"}
              borderRadius={"25px"}
              h={"70px"}
              mt={"56px"}
              type="submit"
              color={"white"}
              bg="linear-gradient(339.96deg, #4050FF -27.39%, #263099 108.61%)"
              fontSize={"20px"}
              fontWeight={"500"}
            >
              ورود به سایت
            </Button>
          </Box>
        </form>
      </Center>
    </Container>
  );
};

export default Login;
