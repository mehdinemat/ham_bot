import axios from "axios";

// export const BASE_URL = 'http://2.187.186.68:4545';
// export const BASE_URL = 'http://192.168.10.226:8001';
const axiosInstance = axios.create({});

export const Base = "https://api.d.aiengines.ir/camera_backend";
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token != null)
    config.headers[
      "Authorization"
    ] = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InJhc2FkIiwidXNlcl9pZCI6IjVPdDliMzhCbE9vd1MxVGNXX1NKIiwiZXhwaXJlIjoxNzE5MDUxOTc1LjMwNzIxMzV9.V3iY2vDbgG1IGJQ8quaLn1wWI5hZ-JcaT1OhH3hdW7o`;

  const ignoreAuth = config.url.startsWith(import.meta.env.VITE_OSRM_SERVICE);
  if (ignoreAuth) {
    delete config.headers["Authorization"];
  }

  return config;
});

export const BASE_URL = import.meta.env.VITE_AI_ENGINE_BASE_URL;

const SOCKET_AUTH = import.meta.env.VITE_SOCKET_AUTH;
export const WEB_SOCKET_URL = (path) =>
  `wss://api.d.aiengines.ir${path}?authorization=${SOCKET_AUTH}`;

export const AI_ENGINE_BASE_URL = import.meta.env.VITE_AI_ENGINE_BASE_URL;

export async function getTopHitsCameraList() {
  return axiosInstance.get(
    `${AI_ENGINE_BASE_URL}/rasad/v1/camera/top_hits_camera_list`
  );
}

export async function getAllCameras() {
  return axiosInstance.get(
    `${AI_ENGINE_BASE_URL}/camera_backend/v1/report/all_camera`
  );
}

export async function getOnlineUsers() {
  return axiosInstance.get(
    `${AI_ENGINE_BASE_URL}/camera_backend/v1/report/online_users`
  );
}

export async function login(username, password) {
  return axiosInstance.post(`${AI_ENGINE_BASE_URL}/rasad/v1/users/login`, {
    username,
    password,
  });
}

export async function getLocationHistory(user_id, start, end) {
  return axiosInstance.get(
    `${BASE_URL}/camera_backend/v1/report/filter_location`,
    {
      params: { user_id, start, end },
    }
  );
}

export async function getFlowRoutingReport(
  type = "camera",
  test = 0,
  tessellation = "qom",
  start_date,
  end_date
) {
  return axiosInstance.get(
    `${
      import.meta.env.VITE_AI_ENGINE_BASE_URL
    }/camera_analyzer/get_routing_reports`,
    {
      params: { type, test, tessellation, start_date, end_date },
    }
  );
}

export async function getOsrmRoutes({ origin, dest }) {
  return axiosInstance.get(
    `${import.meta.env.VITE_OSRM_SERVICE}/route/v1/foot/${origin[1]},${
      origin[0]
    };${dest[1]},${
      dest[0]
    }?overview=false&alternatives=true&steps=true&hints=;`,
    {
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
    }
  );
}

export async function getTehranLocations() {
  return axiosInstance.get(
    `${
      import.meta.env.VITE_OSRM_BACKEND
    }/od/api/locations?database=od/tehran2.db`
  );
}

export async function getTehranOdDestResponse(id, year, month, type) {
  return axiosInstance.get(
    `${
      import.meta.env.VITE_OSRM_BACKEND
    }/od/api/dest?database=od%2Ftehran2.db&year=${year}&month=${month}&type=${type}&id=${id}`
  );
}

export async function getTehranOdOriginResponse(id) {
  return axiosInstance.get(
    `${
      import.meta.env.VITE_OSRM_BACKEND
    }/od/api/origin?database=od%2Ftehran2.db&year=2019&month=all&type=all12&id=${id}`
  );
}

export async function getTehranClydmission(id) {
  return axiosInstance.get(
    `${
      import.meta.env.VITE_OSRM_BACKEND
    }/od/api/location/clydemission?database=od-grouped%2Ftehran_group1.db&targetZone=${id}&from=1`
  );
}

export async function identityChoropletData(startDate, endDate) {
  return axiosInstance.get(
    `${
      import.meta.env.VITE_AI_ENGINE_BASE_URL
    }/camera_analyzer/get_identity_chroplet?shapefile=shapefiles/shahrestan/Shahrestan.shp&col_name=Name_1_En&start="2023-09-01"&end="2023-09-30"`
  );
}
