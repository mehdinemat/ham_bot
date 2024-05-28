import { useEffect, useState } from "react";
import webService from "../../api/WebService";

export const CHROPLETH_CITY = "city";
export const CHROPLETH_PROVINCE = "province";

export const CHROPLETH_CITY_CAMERA = "city_camera";
export const CHROPLETH_PROVINCE_CAMERA = "province_camera";

export default function useChroplethData({ chropleth, status }) {
  const [state, setState] = useState({
    data: [],
  });

  const [start_date, set_start_date] = useState();
  const [end_date, set_end_date] = useState();
  const [testData, setTestData] = useState(0);

  useEffect(() => {
    async function getData() {
      if (chropleth == CHROPLETH_CITY)
        return await webService.getCitiesChroplethData(
          // status,
          start_date,
          end_date,
          testData
        );
      if (chropleth == CHROPLETH_PROVINCE)
        return await webService.getProvinceChroplethData(
          // status,
          start_date,
          end_date,
          testData
        );

      // ---------- CAMERA ----------
      if (chropleth == CHROPLETH_CITY_CAMERA)
        return await webService.getCitiesCameraChroplethData(
          // status,
          start_date,
          end_date,
          testData
        );
      if (chropleth == CHROPLETH_PROVINCE_CAMERA)
        return await webService.getProvinceCameraChroplethData(
          // status,
          start_date,
          end_date,
          testData
        );
    }

    getData()
      .then(({ data: resData }) => {
        // console.log(resData);
        // const groupedData = {
        //   "آسیب کم": [],
        //   "آسیب زیاد": [],
        //   سالم: [],
        // };

        // resData.data_details.forEach((item) => {
        //   const hijabCategory = item.hijab;
        //   groupedData[hijabCategory].push(item);
        // });
        console.log({ data: resData })
        setState({ data: resData });
        // if (filter == "All") {
        //   setState({ data: convertDataFormat(resData.data) });
        // }
        // if (filter == "Low") {
        //   setState({ data: convertDataFormat(groupedData["آسیب کم"]) });
        // }
        // if (filter == "Very") {
        //   setState({ data: convertDataFormat(groupedData["آسیب زیاد"]) });
        // }
        // if (filter == "Healthy") {
        //   setState({ data: convertDataFormat(groupedData["سالم"]) });
        // }
      })
      .catch(console.log);
  }, [start_date, end_date, testData]);


  return {
    chroplethData: state,
    set_start_date,
    set_end_date,
    testData,
    setTestData,
  };
}

function convertDataFormat(data) {
  const newFormat = {};
  data.map((item) => {
    newFormat[item.tile_ID] = { count: item.count, tile_ID: item.tile_ID };
  });
  console.log(data);
  console.log(newFormat);

  return newFormat;
}
