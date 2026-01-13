import { Tabs, TabList, Tab, TabPanels, TabPanel } from "@chakra-ui/react";
import {
  BooleanParam,
  NumberParam,
  useQueryParams,
  withDefault,
} from "use-query-params";
import MainLayout from "../../components/ui/main-layout";
import Statistics from "../statistics/index";
import Pdf from "../../components/dashboard/pdf";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { getApi } from "../../components/lib/api";

const postRequest = (url) => {
  const api = getApi();
  return api.post(url);
};

const Main = () => {
  const [filters, setFilters] = useQueryParams({
    menu: withDefault(BooleanParam, true),
    tab: withDefault(NumberParam, 0),
    page: withDefault(NumberParam, 1),
  });

  const { data: dashboardHistoryData, mutate: mutateDashboardData } = useSWR(
    filters?.tab === 2 &&
      `/v2/stream_manager/dashboard_document?page=${filters?.page}`
  );

  const { data: dashboardImagesData, mutate: mutateImagesData } = useSWR(
    filters?.tab === 3 &&
      `/v2/stream_manager/image_document?page=${filters?.page}`
  );
  const { data: dashboardOverallImagesData } =
    useSWR(
      filters?.tab === 4 &&
        `/v2/stream_manager/image_document?page=${filters?.page}&page_size_image=1000`
    );

  const {
    trigger: triggerDashboardHistory,
    isMutating: isMutatingDashboardHistory,
  } = useSWRMutation(`/v2/stream_manager/dashboard_document`, postRequest, {
    onSuccess: () => mutateDashboardData(),
  });

  const {
    trigger: triggerDashboardImages,
    isMutating: isMutatingDashboardImages,
  } = useSWRMutation(`/v2/stream_manager/image_document`, postRequest, {
    onSuccess: () => mutateImagesData(),
  });

  return (
    <MainLayout>
      <Tabs
        isLazy
        lazyBehavior="unmount"
        defaultIndex={filters?.tab}
        index={filters?.tab}
        onChange={(index) => setFilters({ tab: index })}
        marginRight={
          filters?.menu && window.innerWidth > 900 ? "250px" : "50px"
        }
      >
        <TabList>
          <Tab>داشبورد کلی</Tab>
          <Tab>آمار و ارقام</Tab>
          <Tab>تاریخچه داشبورد</Tab>
          <Tab>تاریخچه خروجی روزانه جزئی</Tab>
          <Tab>تاریخچه خروجی روزانه کلی</Tab>
        </TabList>

        <TabPanels>
          <TabPanel p={0}>
            <Statistics />
          </TabPanel>
          <TabPanel p={0}>
            <Statistics enableCameraFilters={true} />
          </TabPanel>
          <TabPanel p={0}>
            <Pdf
              data={dashboardHistoryData}
              filters={filters}
              setFilters={setFilters}
              trigger={triggerDashboardHistory}
              isMutating={isMutatingDashboardHistory}
            />
          </TabPanel>
          <TabPanel p={0}>
            <Pdf
              data={dashboardImagesData}
              filters={filters}
              setFilters={setFilters}
              trigger={triggerDashboardImages}
              isMutating={isMutatingDashboardImages}
            />
          </TabPanel>
          <TabPanel p={0}>
            <Pdf
              data={dashboardOverallImagesData}
              filters={filters}
              setFilters={setFilters}
              trigger={triggerDashboardImages}
              isMutating={isMutatingDashboardImages}
            />
          </TabPanel>
        </TabPanels>
      </Tabs>
    </MainLayout>
  );
};

export default Main;
