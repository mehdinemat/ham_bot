import {
  GridItem,
  HStack,
  SimpleGrid,
  Skeleton,
  VStack,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import Pagination from "../../components/Pagination2";
import SubFrame from "../../components/ui/sub-frame";
import FaceCard from "../../components/card/face-card";
import {
  ArrayParam,
  BooleanParam,
  NumberParam,
  StringParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import useSWR from "swr";
import MainLayout from "../../components/ui/main-layout";
import FilterDrawer from "../../components/FilterDrawer";
import Headerpages from "../../components/Headerpages";
import _ from "lodash";
import { getApi } from "../../components/lib/api";
import useSWRMutation from "swr/mutation";

const postRequest = (url, { arg }) => {
  const api = getApi();
  return api.post(url, arg);
};

const errorsDict = {
  "Queue is not empty": "صف خالی نشده است",
  "No document found": "داده ای برای شارژ وجود ندارد",
};

const SendSms = ({ isFinal = false, send_sms = true }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [params, setParams] = useState("");
  const [dataTag, setDataTag] = useState("");
  const toast = useToast();
  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    agent_phone_number: withDefault(StringParam, ""),
    name: withDefault(StringParam, ""),
    size: withDefault(NumberParam, 10),
    detect: withDefault(BooleanParam, false),
    option: withDefault(BooleanParam, 1),
    has_identity: withDefault(BooleanParam, false),
    menu: withDefault(BooleanParam, true),
    findface: withDefault(BooleanParam, true),
    kind: withDefault(StringParam, "online"),
    polygon: withDefault(ArrayParam, []),
    video_id: withDefault(StringParam, ""),
    tab: withDefault(NumberParam, 0),
    tab_edited: withDefault(NumberParam, 0),
    nudities: withDefault(ArrayParam, []),
    gender: withDefault(ArrayParam, ["زن"]),
    hijab: withDefault(ArrayParam, []),
    classifier: withDefault(ArrayParam, []),
    label_review_model_name: withDefault(StringParam, ""),
    description: withDefault(ArrayParam, []),
    editor_id: withDefault(StringParam, "0"),
    edited_type: withDefault(StringParam, "all"),
    send_sms: withDefault(StringParam, "all"),
    data_type: withDefault(StringParam, "online"),
    stream_kind: withDefault(ArrayParam, [0, 1, 2, 3]),
  });

  const {
    data: allFrame,
    isLoading: isLoadingFrame,
    mutate,
  } = useSWR(
    `/v2/analyze/filter_process?video_id=&${new URLSearchParams(
      params
    )}&size=10&tab_name=sms_sent`
  );

  const { data: UsersList } = useSWR(`/v2/analyze/editor`);

  const { trigger: triggerCharge } = useSWRMutation(
    `/v2/analyze/charge_sms`,
    postRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفق",
          description: "عملیات شارژ با موفقیت انجام شد",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        mutate();
      },
      onError: (data) => {
        toast({
          title: "ناموفق",
          description: errorsDict?.[data?.response?.data?.detail],
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      },
    }
  );

  const { trigger: triggerComplateCharge } = useSWRMutation(
    `/v2/analyze/complate_charge`,
    postRequest,
    {
      onSuccess: () => {
        toast({
          title: "موفق",
          description: "عملیات خالی شدن شارژ با موفقیت انجام شد",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
        mutate();
      },
    }
  );

  const ids = useMemo(() => allFrame?.data?.map((it) => it?.id), [allFrame]);
  const { data: smsStatus, mutate: mutateSms } = useSWR(
    `/v2/analyze/sms_status?ids=${ids}`
  );

  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber });
  };

  useEffect(() => {
    const next = {
      page: filters?.page,
      agent_phone_number: filters?.agent_phone_number,
      name: filters?.name,
      size: filters?.size,
      detect: !filters?.detect,
      has_identity: filters?.has_identity,
      kind: filters?.kind,
      polygon: filters?.polygon?.toString(),
      video_id: filters?.video_id,
      is_unique: !filters?.tab,
      hijab: filters?.hijab?.toString(),
      nudities: filters?.nudities?.toString(),
      gender: filters?.gender?.toString(),
      classifier: filters?.classifier?.toString(),
      editor_id: filters?.editor_id?.toString(),
      edited_type: filters?.edited_type?.toString(),
      label_review_model_name: filters?.label_review_model_name?.toString(),
      description:
        filters?.data_type == "dataset" ? filters?.data_type?.toString() : "",
      send_sms: filters?.send_sms?.toString(),
      stream_kind: filters?.stream_kind?.toString(),
    };

    if (!_.isEqual(next, params)) {
      setParams(next);
    }
  }, [filters]);

  useEffect(() => {
    setDataTag(
      allFrame?.data?.map((item) => ({ label: item?.hijab, id: item?.id }))
    );
  }, [allFrame]);

  const handleControlCharge = () => {
    triggerCharge({ model_name: isFinal ? "send_sms_2" : "send_sms_1" });
  };

  const handleControlEmptyCharge = () => {
    triggerComplateCharge({
      model_name: isFinal ? "send_sms_2" : "send_sms_1",
    });
  };

  return (
    <MainLayout>
      <HStack
        className="taggedBg"
        backgroundColor={"#f1f5f9"}
        backgroundImage={"../../public/Group.png"}
      >
        <FilterDrawer
          size="xl"
          isOpen={isOpen}
          onClose={onClose}
          title={"کنترل انسانی فریم های برچسب خورده"}
          sidebar={
            <SubFrame
              multiSubNav
              frameFilters={filters}
              UsersList={UsersList}
              setFrameFilters={setFilters}
              controlFilter={true}
              finalControlFilter={isFinal}
            />
          }
        />
        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          h={"100vh"}
          paddingY={"20px"}
          pr={"15px"}
          pl={"10px"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"20px"}
          overflow={"hidden"}
          justifyContent={"space-between"}
          alignItems={"stretch"}
        >
          <VStack
            w="100%"
            h="calc(100vh - 20px)"
            alignItems="stretch"
            spacing={4}
          >
            <VStack w={"100%"} alignItems={"start"} flex={1} overflowY={"auto"}>
              <Headerpages
                filterButton={onOpen}
                title={"کنترل انسانی فریم های برچسب خورده"}
                charge={false}
                onControlCharge={handleControlCharge}
                onControlEmptyCharge={handleControlEmptyCharge}
              />
              {isLoadingFrame ? (
                <SimpleGrid
                  columns={[2, 2, 4]}
                  spacing={4}
                  w={"100%"}
                  h={"600px"}
                  paddingY={"20px"}
                  px={"20px"}
                >
                  {Array(6)
                    .fill()
                    .map((item, index) => (
                      <GridItem key={index}>
                        <HStack w={"100%"} h={"100%"} alignItems={"start"}>
                          <Skeleton
                            height="100%"
                            w={"100%"}
                            borderRadius={"10px"}
                          />
                          <Skeleton
                            height="50%"
                            w={"50%"}
                            borderRadius={"10px"}
                          />
                        </HStack>
                      </GridItem>
                    ))}
                </SimpleGrid>
              ) : (
                <SimpleGrid
                  columns={filters?.findface ? [2, 2, 1] : [1, 2, 2, 3, 4]}
                  spacing={4}
                  w={"100%"}
                >
                  {dataTag &&
                    allFrame?.data?.map((item, index) => (
                      <FaceCard
                        item={item}
                        isTag={true}
                        dataTag={dataTag}
                        setDataTag={setDataTag}
                        key={index}
                        mutate={mutate}
                        labeling={true}
                        control={true}
                        finalControl={isFinal}
                        sms={Object.keys(smsStatus || [])?.includes(item?.id)}
                        smsMutate={mutateSms}
                        smsList={Object?.values(smsStatus?.[item?.id] || [])}
                        edit_status={false}
                      />
                    ))}
                </SimpleGrid>
              )}
            </VStack>
            <Pagination
              currentPage={filters?.page}
              totalPages={Math.ceil(allFrame?.total_counts / 10)}
              onPageChange={handlePageChange}
              totalCount={allFrame?.total_counts}
              textSize="13px"
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  );
};

export default SendSms;
