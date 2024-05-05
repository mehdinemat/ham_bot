import React, { useEffect, useRef, useState } from "react";
import { AiOutlineCloseCircle, AiTwotoneSetting } from "react-icons/ai";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import useTehranLocations from "../../components/hooks/useTehranLocations";
import _ from "lodash";
import { TbArrowsMinimize } from "react-icons/tb";
import { useLocation } from "react-router";
import 'leaflet/dist/leaflet.css';
import { Box } from "@chakra-ui/react";

let Months = [
  { label: "همه", value: "all" },
  { label: "January", value: "1" },
  { label: "February", value: "2" },
  { label: "March", value: "3" },
  { label: "April", value: "4" },
  { label: "May", value: "5" },
  { label: "June", value: "6" },
  { label: "July", value: "7" },
  { label: "August", value: "8" },
  { label: "September", value: "9" },
  { label: "October", value: "10" },
  { label: "November", value: "11" },
  { label: "December", value: "12" },
];
const position = [51.505, -0.09]


function BasicMap(props) {
  const mapRef = useRef();
  const centerRef = useRef([]);

  const { pathname } = useLocation();
  
  const { params, setRout, route } = props;

  const {
    locations,
    odLinesDest,
    odLinesOrigin,
    loadOdLines,
    state,
    setState,
  } = useTehranLocations();

  const [isOpen, setIsOpen] = useState(true);

  // const [params, setParams] = useState({
  //   id: "",
  //   year: "",
  //   month: "",
  //   type: "",
  // });

  let originsSum = _.sumBy(props.data?.odLinesOrigin, "flow");
  let destinationSum = _.sumBy(props.data?.odLinesDest, "flow");

  useEffect(() => {
    if (mapRef.current == null) return;
    // if (centerRef.current[0] != null && centerRef.current[0][0] == props.center[0] && centerRef.current[0][1] == props.center[1]) return;
    const view = [props.center || [29.606022, 52.537804], props.zoom || 4];
    centerRef.current = view;
    // console.log({view});
    mapRef.current.setView(...view);
  }, [props.center]);

  const handleTest = () => {
    // console.log(params)
    // loadOdLines(params.id, params.year, params.month, params.type);
  };

  return (

    <>
    {["/routing-grouped", "/routing-od"].includes(pathname) ? (
      <div
        className={`${
          isOpen ? "block" : "hidden"
        } absolute z-50 bottom-1 left-2 border border-gray-400 bg-black/80 opacity-90 rounded-xl w-96  p-2 shadow-xl`}
      >
        <div className="flex justify-between items-center">
          <button onClick={() => setIsOpen(false)} className="ml-3 ">
            <TbArrowsMinimize size={20} color="#fab209" />
          </button>
          <button onClick={() => console.log(state)} className="ml-3 ">
            sd
          </button>
          <div className="text-sm">
            <p className="text-gray-300">
              مجموع سفر های خروجی:{" "}
              <span className="text-[#e80c29] font-bold">{originsSum}</span>
            </p>
            <p className="text-gray-300">
              مجموع سفر های ورودی :{" "}
              <span className="text-[#9966ff] font-bold">
                {destinationSum}
              </span>
            </p>
          </div>
        </div>
        <div className="ml-2 flex justify-around">
          <div className="">
            <label htmlFor="destination" className="block text-sm text-white">
              مسیر
            </label>

            <select
              onChange={(e) => {
                setRout(e.target.value);
              }}
              name="destination"
              id="destination"
              className="rounded-lg w-36"
            >
              <option className="text-xs" value="origin_destination">
                مبدا و مقصد
              </option>
              <option className="text-xs" value="origin">
                مبدا
              </option>
              <option className="text-xs" value="destination">
                مقصد
              </option>
            </select>
          </div>
          <div className="">
            <label htmlFor="year" className="block text-sm text-white">
              سال
            </label>
            <select
              onChange={
                (e) => props.setParams({ ...params, year: e.target.value })
                // console.log(markId)
              }
              name="year"
              id="year"
              className="rounded-lg w-36"
            >
              <option className="text-xs" value="2019">
                2019
              </option>
              <option className="text-xs" value="2020">
                2020
              </option>
              <option className="text-xs" value="2021">
                2021
              </option>
            </select>
          </div>
        </div>

        <div className="ml-2 flex justify-around">
          <div className="">
            <label htmlFor="month" className="block text-sm text-white">
              ماه
            </label>
            <select
              onChange={(e) =>
                props.setParams({ ...params, month: e.target.value })
              }
              name="month"
              id="month"
              className="rounded-lg w-36"
            >
              {Months.map((item) => (
                <option className="text-xs" value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
          <div className="">
            <label htmlFor="type" className="block text-sm text-white">
              نوع سفر
            </label>
            <select
              onChange={(e) =>
                props.setParams({ ...params, type: e.target.value })
              }
              name="type"
              id="type"
              className="rounded-lg w-36"
            >
              <option className="text-xs" value="all12">
                همه{" "}
              </option>
              <option className="text-xs" value="7">
                زندگی شبانه{" "}
              </option>
              <option className="text-xs" value="2">
                پیک بعد از ظهر های آخر هفته
              </option>
              <option className="text-xs" value="1">
                پیک صبح روز های هفته
              </option>
              {/* <option className="text-xs" value="">
              پیک بعد از ظهر آخر هفته
            </option>
            <option className="text-xs" value="">
              پیک صبح آخر هفته
            </option> */}
            </select>
          </div>
        </div>
        <div className="flex justify-around mt-2">
          <button
            onClick={handleTest}
            className="bg-green-400 text-sm px-3 py-1 rounded-lg hover:bg-green-500"
          >
            اعمال فیلتر
          </button>
          <button
            onClick={() =>
              setState({
                locations: [],
                odLinesDest: [],
                odLinesOrigin: [],
                clydmissionLines: [],
              })
            }
            className="bg-red-400 text-sm px-3 py-1 rounded-lg hover:bg-red-500"
          >
            پاک سازی
          </button>
          {/* <button onClick={() => console.log(props.data)}>test</button> */}
        </div>
        <div className="overflow-y-auto h-64 mt-2">
          <table className="min-w-full  divide-y divide-gray-400 table-fixed dark:divide-gray-700">
            <thead className="bg-gray-200 dark:bg-gray-700">
              <tr>
                <th
                  scope="col"
                  className="py-3 px-6 text-xs font-medium tracking-wider text-left text-gray-700 uppercase dark:text-gray-400"
                >
                  Origin
                </th>
                <th
                  scope="col"
                  className="py-3 px-6 text-xs font-medium tracking-wider text-left text-gray-700 uppercase dark:text-gray-400"
                >
                  Destination
                </th>
                <th
                  scope="col"
                  className="py-3 px-6 text-xs font-medium tracking-wider text-left text-gray-700 uppercase dark:text-gray-400"
                >
                  Number
                </th>
              </tr>
            </thead>
            <tbody className="bg-gray-200 divide-y divide-gray-200 dark:bg-gray-800 dark:divide-gray-700">
              {["destination", "origin_destination"].includes(route) ? (
                <>
                  {props.data?.odLinesDest?.map((item) => {
                    return (
                      <tr className="hover:bg-gray-100 dark:hover:bg-gray-700 text-[#4f17bf]">
                        <td className="py-4 px-6 text-sm font-medium  whitespace-nowrap ">
                          {item.origin}
                        </td>
                        <td className="py-4 px-6 text-sm font-medium  whitespace-nowrap ">
                          {item.destination}
                        </td>
                        <td className="py-4 px-6 text-sm font-medium  whitespace-nowrap ">
                          {item.flow}
                        </td>
                      </tr>
                    );
                  })}
                </>
              ) : (
                ""
              )}
              {["origin", "origin_destination"].includes(route) ? (
                <>
                  {" "}
                  {props.data?.odLinesOrigin?.map((item) => (
                    <tr className="hover:bg-gray-100 dark:hover:bg-gray-700 text-[#e80c29]">
                      <td className="py-4 px-6 text-sm font-medium  whitespace-nowrap ">
                        {item.origin}
                      </td>
                      <td className="py-4 px-6 text-sm font-medium  whitespace-nowrap ">
                        {item.destination}
                      </td>
                      <td className="py-4 px-6 text-sm font-medium  whitespace-nowrap ">
                        {item.flow}
                      </td>
                    </tr>
                  ))}
                </>
              ) : (
                ""
              )}
            </tbody>
          </table>
        </div>
      </div>
    ) : (
      ""
    )}

    <div
      className={`${
        isOpen ? "hidden" : "block"
      } absolute z-50 bottom-1 left-2 border border-gray-400 bg-black/80 opacity-90 rounded-xl w-14 h-10 flex justify-center items-center`}
    >
      <button onClick={() => setIsOpen(true)}>
        <AiTwotoneSetting size={25} color="#fab209" />
      </button>
    </div>
    <Box height="100vh" width="100%">
      <MapContainer
        ref={(map) => {
          mapRef.current = map;
        }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
        center={props.center || [29.606022, 52.537804]}
        zoom={props.zoom || 6}
        
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {props.children}
      </MapContainer>
    </Box>
  </>
   
  );
}

export default BasicMap;
