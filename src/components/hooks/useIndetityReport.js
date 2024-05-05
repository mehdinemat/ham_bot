import { useEffect, useState } from "react";
import webService from "../api/WebService";

export default function useIdentityReports() {

    const [reports, setReports] = useState({});


    useEffect(() => {
        webService.getIdentityReport().then(({data}) => {
            setReports(data);
        }).catch(console.log);
        
    }, [])

    return reports;
}