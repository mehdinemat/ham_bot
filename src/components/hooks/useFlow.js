import { useEffect, useState } from "react";
import { getFlowRoutingReport } from "../api";

function useFlow({ type, locations }) {

    const [inProgress, setInProgress] = useState(false);
    const [flowData, setFlowData] = useState([]);
    const [odLines, setOdLines] = useState({
        odLinesDest: [],
        odLinesOrigin: []
    })
    const [start_date, set_start_date] = useState();
    const [end_date, set_end_date] = useState();

    useEffect(() => {
        triggerApi();
      }, [start_date, end_date]);

    const findCenterFor = (key) => {
        try {

            return locations.find(({ featuer }) => {
                return featuer.properties.INDEX25000 == key
            }).center
        } catch (e) {
            console.log(e.message);
            return [0, 0]
        }
    }

    function triggerApi(tessellation = "qom") {
        async function callApi() {
            setInProgress(true);
            try {
                const { data } = await getFlowRoutingReport(type , 0 , tessellation , start_date, end_date  );
                setFlowData(data.flow.map((flowData) => {
                    return {
                        ...flowData,
                        latLngorigin: findCenterFor(flowData.origin),
                        latLngDestenation: findCenterFor(flowData.destination),
                    }
                }))
            } catch (e) {
                console.log(e);
                setFlowData([]);
                setOdLines(
                    {
                        odLinesDest: [],
                        odLinesOrigin: []
                    }
                )
            }
            setInProgress(false)
        }
        callApi();
    }

    useEffect(() => {
        triggerApi();
    }, []);

    const loadOdLines = (feature) => {

        const odLinesDest = [];
        const odLinesOrigin = [];

        flowData.map(({ destination, origin, flow }) => {
            // console.log(feature.properties);
            const key = feature.properties.INDEX25000;
            console.log(feature.properties);
            // alert(JSON.stringify({
            //     key,
            //     destination,
            //     origin
            // }))

            if (key == destination) {
                odLinesDest.push({
                    latLngorigin: findCenterFor(origin),
                    latLngDestenation: findCenterFor(destination),
                    flow
                })
            }
            if (key == origin) {
                odLinesOrigin.push({
                    latLngorigin: findCenterFor(origin),
                    latLngDestenation: findCenterFor(destination),
                    flow
                })
            }
        });
        setOdLines({
            odLinesDest,
            odLinesOrigin
        })
    }

    return {
        flowData,
        loadOdLines,
        odLinesDest: odLines.odLinesDest,
        odLinesOrigin: odLines.odLinesOrigin,
        inProgress,
        triggerApi,
        start_date,
        set_start_date,
        end_date,
        set_end_date,
    };
}


export default useFlow;