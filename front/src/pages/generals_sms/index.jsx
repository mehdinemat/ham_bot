import React from "react";
import GridTable from "../../components/table/gridTable";
import MainLayout from "../../components/ui/main-layout";
import { Button, HStack, VStack } from "@chakra-ui/react";
import { BooleanParam, useQueryParams, withDefault } from "use-query-params";

const Index = () => {
  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
  });

  const handleDownloadFile = () => {};

  return (
    <MainLayout>
      <HStack
        colSpan={8}
        backgroundColor={"#f1f5f9"}
        backgroundImage={"../../public/Group.png"}
        backgroundSize={"cover"}
        w={"100%"}
        height={"100vh"}
        overflowY={"scroll"}
      >
        {/* <FilterDrawer isOpen={isOpenFilter} onClose={onCloseFilter} title={'فیلم آنلاین'} sidebar={<SubLayout />} /> */}

        <VStack
          marginRight={
            filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
          }
          transition={".5s"}
          px={"20px"}
          sx={{ "::-webkit-scrollbar": { display: "none" } }}
          w={"100%"}
          gap={"20px"}
          justifyContent={"space-between"}
          mt={window.innerWidth > 1600 ? "0px" : "0px"}
          height={"100vh"}
        >
          <GridTable />
        </VStack>
      </HStack>
    </MainLayout>
  );
};

export default Index;
