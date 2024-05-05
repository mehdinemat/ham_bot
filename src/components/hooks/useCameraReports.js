import { BASE_URL } from '../api';
import axios from 'axios';
import { useEffect, useState } from "react";
import webService from "../api/WebService";
import useSWR from 'swr';

const useCameraReports = () => {


  const fetcher = url => axios.get(BASE_URL + url, {
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
    }
  }).then(res => res.data)

  const { data, isLoading, error } = useSWR(`/camera_backend/v1/report/online_users`, fetcher, { refreshInterval: 5000 })
  const [reports, setReports] = useState({});
  const [test, setTest] = useState(0);
  const [start_date, set_start_date] = useState();
  const [end_date, set_end_date] = useState();
  

  useEffect(() => {
    webService
      .getCameraReport(test ,start_date, end_date )
      .then(({ data }) => {
        setReports(data);
      })
      .catch(console.log);
  }, [test,start_date, end_date])

  return { reports, test, setTest, set_start_date, set_end_date ,onlines:data};
};

export default useCameraReports;
