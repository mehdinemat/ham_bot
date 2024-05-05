import { useEffect, useState } from "react";
import {
  getTehranClydmission,
  getTehranLocations,
  getTehranOdDestResponse,
  getTehranOdOriginResponse
} from "../../api";

const useTehranLocations = () => {
  const [state, setState] = useState({
    // route: "origin_destination",
    locations: [],
    odLinesDest: [],
    odLinesOrigin: [],
    clydmissionLines: [],
  });

  const loadOdLines = (id, year, month, type) => {
    const result = { ...state };
    getTehranOdDestResponse(id, year, month, type)
      .then(({ data }) => {
        // console.log(data);
        // console.log(state.route);
        // if (state.route == "origin_destination" || state.route == "destination") {
        result.odLinesDest = data;
        // } else {
        //   result.odLinesDest = [];
        // }
        getTehranOdOriginResponse(id, year, month, type)
          .then(({ data }) => {
            // console.log(data);
            // if (state.route == "origin_destination" || state.route == "origin") {
            result.odLinesOrigin = data;
            // } else {
            //   result.odLinesOrigin = [];
            //   console.log("sadadad");
            // }

            console.log(result);
            setState(result);
          })
          .catch(console.log);
      })
      .catch(console.log);
  };

  const loadClydmissionLines = (id) => {
    getTehranClydmission(id)
      .then(({ data }) => {
        const result = { ...state, clydmissionLines: data };
        setState(result);
      })
      .catch(console.log);
  };

  useEffect(() => {
    getTehranLocations()
      .then(({ data }) => {
        setState({ ...state, locations: data });
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  return {
    ...state,
    state,
    setState,
    // route,
    // setRout,
    loadOdLines,
    loadClydmissionLines,
  };
};

export default useTehranLocations;
