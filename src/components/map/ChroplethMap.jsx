import React, { useState } from "react";
import BasicMap from "./BasicMap";
import { GeoJSON } from "react-leaflet";
import chroma from "chroma-js";
import { toast } from "react-hot-toast";
import ChroplethModal from "../modal/ChroplethModal";

const FILL_COLOR = "#005238";

const ChroplethMap = ({ data, ...props }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [param, setParam] = useState({
    name: "",
    count: "",
  });

  const handle_EachFeature = (feature, layer) => {
    const r = Math.random();
    const scale = chroma.scale(["#eeeeee", "#00ffae", FILL_COLOR]);
    layer.setStyle({ fillColor: scale(r).hex(), fillOpacity: 1 });

    layer.on({
      click: (e) => {
        console.log(feature);
        setParam({
          name: feature.properties.NAME_1,
          count: r.toFixed(2),
        });
        setIsOpen(true);
        // toast(feature.properties.NAME_1);
      },
    });
  };

  function closeModal() {
    setIsOpen(false);
  }

  function openModal() {
    setIsOpen(true);
  }

  return (
    <>
      <BasicMap {...props}>
        {data.map((item) => {
          return (
            <GeoJSON
              pathOptions={{
                color: FILL_COLOR,
                weight: 1,
                opacity: 1,
              }}
              onEachFeature={handle_EachFeature}
              data={item}
            />
          );
        })}
      </BasicMap>

      <ChroplethModal isOpen={isOpen} closeModal={closeModal}>
        <div class="flex flex-col" style={{ direction: "rtl" }}>
          <div class="overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div class="inline-block min-w-full py-2 sm:px-6 lg:px-8">
              <div class="overflow-hidden">
                <table class="min-w-full text-right text-sm font-light">
                  <thead class="border-b bg-gray-400 font-medium dark:border-neutral-500">
                    <tr>
                      <th scope="col" class="px-6 py-4">
                        نام استان
                      </th>
                      <th scope="col" class="px-6 py-4">
                        تعداد
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="border-b dark:border-neutral-500">
                      <td class="whitespace-nowrap px-6 py-4 font-medium">
                        {param.name}
                      </td>
                      <td class="whitespace-nowrap px-6 py-4">{param.count}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <button
            type="button"
            className="inline-flex justify-center rounded-md border border-transparent bg-red-100
             px-4 py-2 text-sm font-medium text-red-900 hover:bg-red-200 focus:outline-none
              focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
            onClick={closeModal}
          >
            بازگشت
          </button>
        </div>
      </ChroplethModal>
    </>
  );
};

export default ChroplethMap;
