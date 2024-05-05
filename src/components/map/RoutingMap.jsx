
import React, { Fragment, useState } from "react";
import BasicMap from "./BasicMap";
import { GeoJSON, Marker, Polyline } from "react-leaflet";
import chroma from "chroma-js";
import useRouting from "../../hooks/useRouting";
import { markerBlueCircle, markerGreenCircle } from "./icons";
import { decode } from "@googlemaps/polyline-codec";
import { useRef } from "react";

import qomShapefile from "../../shapefiles/qom.json";
import tehranShapefile from "../../shapefiles/tehran.json";
import DatePicker from "react-multi-date-picker";
import { BsCalendar2DateFill } from "react-icons/bs";
import LayoutMap from "../LayoutMap";
const FILL_COLOR = "#3996fa";



const RoutingMap = ({ data, ...props }) => {
  const locRef = useRef({
    data: [qomShapefile],
  });

  const [show_DatePicker, set_show_DatePicker] = useState(false);

  const {
    coordinates,
    routes,
    occurences,
    triggerApi,
    inProgress,
    test,
    setTest,
    set_start_date,
    set_end_date,
  } = useRouting({ type: props.type });

  const handle_filterChanged = (e) => {
    const value = e.target.value;
    switch (value) {
      case "qom":
        locRef.current.data = [qomShapefile];
        break;
      case "tehran":
        locRef.current.data = [tehranShapefile];
        break;
    }
    triggerApi(value);
  };

  const handleChangeDate = (e, text) => {
    let date = e.format();
    // console.log(date)
    if (text == "start") {
      set_start_date(date);
    } else {
      set_end_date(date);
    }
  };

  return (
    <>
      <LayoutMap>
        <BasicMap {...props}>
          {occurences && (
            <div style={{ zIndex: 400 }}
              className=" absolute left-4 top-60 bg-white px-6 py-3 rounded shadow-2xl max-h-80 max-w-60 text-sm scroll-container overflow-y-scroll">
              {Object.entries(occurences).map((entry) => {
                if (test == 1) {
                  return (
                    <div
                      style={{ direction: "rtl", color: "#5a5a5a", fontFamily: "Vazir" }}
                    // key={entry[0]}
                    >{`${entry[1]} : ${entry[0]}`}</div>
                  );
                }
                return null;
              })}
            </div>
          )}
          {!inProgress && (
            <>
              {/* {locRef.current.data.map((item) => {
              return (
                <GeoJSON
                  pathOptions={{
                    color: FILL_COLOR,
                    weight: 1,
                    fillOpacity: 0.1,
                  }}
                  data={item}
                />
              );
            })} */}

              {coordinates.map((item) => {
                return (
                  <Fragment key={item.id}>
                    <Marker icon={markerGreenCircle} position={item.origin} />
                    <Marker icon={markerBlueCircle} position={item.dest} />
                  </Fragment>
                );
              })}
              {routes?.map((item) => {
                return item.routes.map((route) => {
                  return route.legs.map((leg) => {
                    return leg.steps.map((step) => {
                      return (
                        <Polyline
                          color="#7734eb66"
                          positions={decode(step.geometry)}
                        />
                      );
                    });
                  });
                });
              })}
            </>
          )}

          <div
            style={{ zIndex: 500, direction: "rtl" }}
            className={`absolute top-20 left-4 bg-white shadow border border-gray-300 p-2 rounded-md flex flex-col ${show_DatePicker ? "block" : "hidden"
              }`}
          >
            <div className="flex justify-between items-center">
              <label htmlFor="date">انتخاب بازه زمانی</label>
              <span
                onClick={() => set_show_DatePicker(false)}
                className="text-red-600 cursor-pointer"
              >
                X
              </span>
            </div>
            <div className="flex gap-1">
              از
              <DatePicker
                id="start_date"
                style={{ width: "70px" }}
                // range
                onChange={(e) => handleChangeDate(e, "start")}
                // value={start_date}
                // dateSeparator=" تا "
                // calendar={persian}
                // locale={persian_fa}
                calendarPosition="bottom-right"
              />
              تا
              <DatePicker
                id="end_date"
                style={{ width: "70px" }}
                // range
                onChange={(e) => handleChangeDate(e, "end")}
                // value={end_date}
                // dateSeparator=" تا "
                // calendar={persian}
                // locale={persian_fa}
                calendarPosition="bottom-right"
              />
            </div>
          </div>
          <div
            style={{ zIndex: 400 }}
            className={`absolute top-20 left-4 ${show_DatePicker ? "hidden" : "block"
              }`}
          >
            <button onClick={() => set_show_DatePicker(true)}>
              <BsCalendar2DateFill size={35} />
            </button>
          </div>

          <div
            className="p-2 absolute left-4 top-32 bg-white rounded shadow"
            style={{
              zIndex: 400,
              direction: "rtl",
            }}
          >
            <select onChange={handle_filterChanged} className="p-1 vazir w-32">
              <option value={"qom"}>قم</option>
              <option value={"tehran"}>تهران</option>
            </select>
          </div>

          <div
            style={{ zIndex: 400 }}
            className="absolute top-44 left-4 bg-white shadow border border-gray-300 p-2 rounded-md"
          >
            {true && (
              <div className="text-right flex flex-col ">
                <div className="text-right flex flex-col mb-1">
                  <span>
                    <label className="vazir px-2" htmlFor="fakeData">
                      دیتا جعلی
                    </label>
                    <input
                      checked={test == 1 ? true : false}
                      type="radio"
                      id="fakeData"
                      onChange={() => setTest(1)}
                    />
                  </span>
                  <span>
                    <label className="vazir px-2" htmlFor="orginalData">
                      دیتا واقعی
                    </label>
                    <input
                      checked={test == 0 ? true : false}
                      type="radio"
                      id="orginalData"
                      onChange={() => setTest(0)}

                    />
                  </span>
                </div>
              </div>
            )}
          </div>
        </BasicMap>
      </LayoutMap>
    </>
  );
};

export default RoutingMap;
