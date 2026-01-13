import {
  Button,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Switch,
  Text,
  useToast,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import useSWR from "swr";
import { getApi } from "../../components/lib/api";
import useSWRMutation from "swr/mutation";

const postRequest = (url, { arg }) => {
  const api = getApi();
  api.put(url, arg);
};

const Index = () => {
  const toast = useToast();
  const [isAdmin, setIsAdmin] = useState([]);

  const { data: dataSetting } = useSWR(`/v2/settings/`);
  const { trigger: triggerSetting } = useSWRMutation(
    `/v2/settings/`,
    postRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفق",
          description: "عملیات با موفقیت انجام شد",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
      },
    }
  );

  const { register, handleSubmit, control } = useForm();

  useEffect(() => {
    setIsAdmin(localStorage.getItem("account_role"));
  }, []);

  const addSetting = (e) => {
    triggerSetting(e);
  };

  return (
    <>
      <HStack
        colSpan={8}
        backgroundColor={"#f1f5f9"}
        backgroundImage={"../../public/Group.png"}
        backgroundSize={"cover"}
        w={"100%"}
        overflowY={"scroll"}
      >
        <VStack
          transition={".5s"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"20px"}
          overflow={"auto"}
          justifyContent={"space-between"}
          alignItems={"start"}
        >
          <VStack
            w={"100%"}
            alignItems={"start"}
            as={"form"}
            onSubmit={handleSubmit(addSetting)}
            gap={3}
          >
            {dataSetting?.map((item) => (
              <VStack
                key={item?.key}
                alignItems={"start"}
                w={"100%"}
                justifyContent={"space-between"}
              >
                <VStack w={"100%"} alignItems={"start"}>
                  {item?.key?.split(">")?.[0] && (
                    <Text fontWeight={"bold"} fontSize={"25px"}>
                      {item?.key?.split(">")?.[0]}
                    </Text>
                  )}
                  {item?.type == "duration" && (
                    <VStack pr={"10px"} w={"100%"} alignItems={"start"}>
                      <Text>{item?.label}: </Text>
                      <Input
                        bgColor={"white"}
                        {...register(`${item?.key}`)}
                        defaultValue={item?.value}
                        w={"200px"}
                      />
                    </VStack>
                  )}
                  {item?.type == "boolean" && (
                    <VStack pr={"10px"} w={"100%"} alignItems={"start"}>
                      <FormControl
                        display="flex"
                        alignItems="center"
                        dir="ltr"
                        w={"fit-content"}
                      >
                        <Controller
                          name={item.key}
                          control={control}
                          defaultValue={item.value === "1" ? "1" : "0"} // normalize on load
                          render={({ field }) => (
                            <Switch
                              mr={1}
                              isChecked={field.value === "1"} // UI shows ON if value === "1"
                              onChange={(e) => {
                                const checked = e.target.checked;
                                field.onChange(checked ? "1" : "0"); // store "1" or "0"
                              }}
                            />
                          )}
                        />
                        <FormLabel htmlFor="email-alerts" mb="0">
                          :{item?.label}
                        </FormLabel>
                      </FormControl>
                    </VStack>
                  )}
                </VStack>
              </VStack>
            ))}
            <Button type="submit" bgColor="#0F172A" color={"white"}>
              ارسال
            </Button>
          </VStack>
        </VStack>
      </HStack>
    </>
  );
};

export default Index;
