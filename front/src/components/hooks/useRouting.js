import React, { useEffect, useRef, useState } from "react";

import osrmSample from "../api/samples/osrmsample.json";
import { getFlowRoutingReport, getOsrmRoutes } from "../api";

const SAMPLE_LOCATIONS = osrmSample.map((item) => {
  return {
    id: item.id,
    origin: [item.lat, item.lng],
    dest: [item.destination_lat, item.destination_lng],
  };
});

const useRouting = ({ type }) => {
  const [inProgress, setInProgress] = useState();

  const [state, setState] = useState({
    routingResult: [],
  });
  const [locations, setLocations] = useState([]);
  const [test, setTest] = useState(0);
  const [start_date, set_start_date] = useState();
  const [end_date, set_end_date] = useState();

//   useEffect(() => {
//     triggerApi();
//   }, []);

  useEffect(() => {
    triggerApi();
  }, [start_date, end_date, test]);

  const routesRef = useRef([]);
  const occurancesRef = useRef({});

  function triggerApi(tessellation) {
    async function callApi() {
      setInProgress(true);
      try {
        const { data } = await getFlowRoutingReport(
        //   null,
        //   null,
          type,
          test,
          tessellation,
          start_date,
          end_date
        );
        setState({ ...state, routingResult: [] });
        setLocations(
          data.routing.map((item) => {
            return {
              id: item.id,
              origin: [item.lat, item.lng],
              dest: [item.destination_lat, item.destination_lng],
            };
          })
        );
      } catch (e) {
        console.log(e);
        setState({ ...state, routingResult: [] });
        setLocations([]);
      }
      setInProgress(false);
    }
    callApi();
  }

  useEffect(() => {
    triggerApi();
  }, [type]);

  useEffect(() => {
    async function callApi() {
      routesRef.current = [];
      occurancesRef.current = {};
      for (let i = 0; i < locations.length; i++) {
        const item = locations[i];
        const { data } = await getOsrmRoutes(item);
        const roadOccurences = [];
        data.routes.map(({ legs }) => {
          legs.map((leg) => {
            leg.summary.split(",").map((name) => {
              roadOccurences.push(name);
            });
          });
        });
        roadOccurences.map((roadOccurance) => {
          if (occurancesRef.current[roadOccurance] == null) {
            occurancesRef.current[roadOccurance] = 0;
          }
          occurancesRef.current[roadOccurance] =
            occurancesRef.current[roadOccurance] + 1;
        });
        routesRef.current.push(data);
        setState({
          ...state,
          routingResult: [...routesRef.current],
          occurences: occurancesRef.current,
        });
      }
    }
    callApi();
  }, [locations]);

  return {
    coordinates: locations,
    routes: state.routingResult,
    occurences: state.occurences,
    inProgress,
    triggerApi,
    test,
    setTest,
    start_date,
    set_start_date,
    end_date,
    set_end_date,
  };
};

export default useRouting;
