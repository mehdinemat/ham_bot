import { HStack, SimpleGrid, VStack, useDisclosure } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import Pagination from "../../components/Pagination2";
import SubFrame from "../../components/ui/sub-frame";
import FaceCard from "../../components/card/face-card";
import { useParams } from "react-router-dom";
import {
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

const Frame = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const [params, setParams] = useState("");
  const param = useParams();
  const [filters, setFilters] = useQueryParams({
    page: withDefault(NumberParam, 1),
    agent_phone_number: withDefault(StringParam, ""),
    agent_family: withDefault(StringParam, ""),
    size: withDefault(NumberParam, 6),
    detect: withDefault(BooleanParam, false),
    option: withDefault(BooleanParam, 1),
    menu: withDefault(BooleanParam, true),
    findface: withDefault(BooleanParam, false),
  });

  const { data: dataFrame } = useSWR(
    `/v2/analyze/filter_process?${new URLSearchParams(params)}&video_id=${
      param?.id
    }${!filters.detect ? "&is_kandid=true" : "&is_kandid=false"}`
  );
  const handlePageChange = (pageNumber) => {
    setFilters({ page: pageNumber });
  };

  useEffect(() => {
    setParams({
      page: filters?.page,
      agent_phone_number: filters?.agent_phone_number,
      agent_family: filters?.agent_family,
      size: filters?.size,
      detect: !filters?.detect,
    });
  }, [filters]);

  return (
    <MainLayout>
      <HStack className="taggedBg" backgroundColor={"#f1f5f9"}>
        {/* <SubFrame /> */}
        <FilterDrawer
          isOpen={isOpen}
          onClose={onClose}
          title={"فیلم های برچسب خورده"}
          sidebar={<SubFrame />}
        />

        <VStack
          marginRight={filters?.menu ? "250px" : "50px"}
          transition={".5s"}
          minH={"100vh"}
          paddingTop={"20px"}
          px={"20px"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"20px"}
          overflow={"hidden"}
          align="stretch"
        >
          <VStack
            w={"100%"}
            h="calc(100vh - 25px)"
            alignItems={"stretch"}
            spacing={4}
          >
            <VStack w={"100%"} alignItems={"start"} flex={1} overflowY={"auto"}>
              <Headerpages
                filterButton={onOpen}
                title={"فریم های برچسب خورده"}
              />
              <SimpleGrid
                columns={filters?.findface ? [2, 2, 1] : [2, 2, 1]}
                spacing={4}
                w={"100%"}
              >
                {dataFrame?.data?.map((item) => (
                  <FaceCard key={item?.id} item={item} />
                ))}
              </SimpleGrid>
            </VStack>
            <Pagination
              currentPage={filters?.page}
              totalPages={Math.ceil(dataFrame?.total_counts / 6)}
              onPageChange={handlePageChange}
              totalCount={dataFrame?.total_counts}
            />
          </VStack>
        </VStack>
      </HStack>
    </MainLayout>
  );
};

export default Frame;
