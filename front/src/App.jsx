import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Main from "./pages/cameras/main";
import Entezami from "./pages/cameras/entezami";
import Mobile from "./pages/cameras/mobile";
import OutSide from "./pages/cameras/outside";
import Archive from "./pages/archive";
import ArchiveMovie from "./pages/archiveMovie";
import Tagged from "./pages/tags/tagged";
import { ReactRouter6Adapter } from "use-query-params/adapters/react-router-6";
import { QueryParamProvider } from "use-query-params";
import { fetcher } from "./components/lib/api";
import { SWRConfig } from "swr";
import Login from "./pages/login";
import ProtectedRoute from "./components/lib/protectedRoute";
import Camera from "./pages/map/camera";
import OdPanel from "./pages/map/routing-od";
import Activity from "./pages/activity";
import ShowLoc from "./pages/map/show_loc";
import All from "./pages/tags/all";
import AddStream from "./pages/addstream/main";
// import AddIdentity from './pages/addidentity/main'
import Bts from "./pages/tags/bts";
import Info from "./pages/send_message/info";
import File from "./pages/jud_file/file";
import ArchiveFrame from "./pages/archive_frame/archive";
import Control from "./pages/tags/control";
import SendSms from "./pages/tags/send_sms";
import CameraCityChropleth from "./pages/map/city-identity";
import CameraCountryChropleth from "./pages/map/country-identity";
import Stream from "./pages/stream/main";
import Settings from "./pages/settings/index";
import Generals from "./pages/generals/index";
import GeneralsSms from "./pages/generals_sms/index";
import Dashboard from "./pages/dashboard/main";
import { isConfigLoaded } from "./config";
import Identity from "./pages/identity";
import SmsTable from "./pages/sms_table";
import Frame from "./pages/tags/frame";

function App() {
  const [ready, setReady] = useState(isConfigLoaded());

  useEffect(() => {
    if (!isConfigLoaded()) {
      const check = setInterval(() => {
        if (isConfigLoaded()) {
          clearInterval(check);
          setReady(true);
        }
      }, 50);
    }
  }, []);

  if (!ready) return <div>Loading configuration...</div>;

  return (
    <BrowserRouter>
      <QueryParamProvider adapter={ReactRouter6Adapter}>
        <SWRConfig value={{ fetcher }}>
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Main />
                </ProtectedRoute>
              }
            />
            <Route
              path="/entezami"
              element={
                <ProtectedRoute>
                  <Entezami />
                </ProtectedRoute>
              }
            />
            {/* <Route path='/camera' element={<ProtectedRoute><Camera /></ProtectedRoute>} /> */}
            <Route
              path="/mobile"
              element={
                <ProtectedRoute>
                  <Mobile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/outside"
              element={
                <ProtectedRoute>
                  <OutSide />
                </ProtectedRoute>
              }
            />
            <Route
              path="/archive"
              element={
                <ProtectedRoute>
                  <Archive />
                </ProtectedRoute>
              }
            />
            <Route
              path="/archive-movie"
              element={
                <ProtectedRoute>
                  <ArchiveMovie />
                </ProtectedRoute>
              }
            />
            <Route
              path="/identity"
              element={
                <ProtectedRoute>
                  <Identity />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tagged"
              element={
                <ProtectedRoute>
                  <Tagged />
                </ProtectedRoute>
              }
            />
            <Route
              path="/frame/:id"
              element={
                <ProtectedRoute>
                  <Frame />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cameras"
              element={
                <ProtectedRoute>
                  <Main />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            {/* <Route path='/statistics' element={<ProtectedRoute><Statistics /></ProtectedRoute>} /> */}
            <Route
              path="/stream"
              element={
                <ProtectedRoute>
                  <Stream />
                </ProtectedRoute>
              }
            />
            <Route
              path="/activity"
              element={
                <ProtectedRoute>
                  <Activity />
                </ProtectedRoute>
              }
            />
            <Route
              path="/all"
              element={
                <ProtectedRoute>
                  <All />
                </ProtectedRoute>
              }
            />
            <Route
              path="/frame_control"
              element={
                <ProtectedRoute>
                  <Control />
                </ProtectedRoute>
              }
            />
            <Route
              path="/final_frame_control"
              element={
                <ProtectedRoute>
                  <Control isFinal />
                </ProtectedRoute>
              }
            />
            <Route
              path="/list_sent_sms_messages"
              element={
                <ProtectedRoute>
                  <SendSms />
                </ProtectedRoute>
              }
            />
            <Route
              path="/archive_frame"
              element={
                <ProtectedRoute>
                  <ArchiveFrame />
                </ProtectedRoute>
              }
            />
            <Route
              path="/report_camera"
              element={
                <ProtectedRoute>
                  <Camera />
                </ProtectedRoute>
              }
            />
            <Route
              path="/routing-od"
              element={
                <ProtectedRoute>
                  <OdPanel type="identity" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/country-identity"
              element={
                <ProtectedRoute>
                  <CameraCountryChropleth showHealthUi={true} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/city-identity"
              element={
                <ProtectedRoute>
                  <CameraCityChropleth showHealthUi={true} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/file"
              element={
                <ProtectedRoute>
                  <File />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sms"
              element={
                <ProtectedRoute>
                  <Info />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bts"
              element={
                <ProtectedRoute>
                  <Bts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/addstream"
              element={
                <ProtectedRoute>
                  <AddStream />
                </ProtectedRoute>
              }
            />
            {/* <Route path='/addidentity' element={<ProtectedRoute><AddIdentity /></ProtectedRoute>} /> */}
            <Route
              path="/show_loc/:id"
              element={
                <ProtectedRoute>
                  <ShowLoc />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/generals"
              element={
                <ProtectedRoute>
                  <Generals />
                </ProtectedRoute>
              }
            />
            <Route
              path="/generals_sms"
              element={
                <ProtectedRoute>
                  <GeneralsSms />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sms_table"
              element={
                <ProtectedRoute>
                  <SmsTable />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
          </Routes>
        </SWRConfig>
      </QueryParamProvider>
    </BrowserRouter>
  );
}

export default App;
