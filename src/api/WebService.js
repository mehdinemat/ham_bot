import axios from "axios";

const PYTHON_BASE_URL = import.meta.env.VITE_AI_ENGINE_BASE_URL;

class WebService {
  async getIdentityReport() {
    return await axios.get(`${PYTHON_BASE_URL}/camera_analyzer/get_identity_reports`);
  }

  async getCameraReport(test = 0, start_date, end_date) {
    return await axios.get(`${PYTHON_BASE_URL}/camera_analyzer/get_Camera_reports`, {
      params: {
        test,
        start_date,
        end_date,
      }
    });
  }

  async getCitiesChroplethData(start_date, end_date, testData) {
    const params = {
      // shapefile: "city",
      // col_name: "Name_1_En",
      // test: testData,
      // start_date,
      // end_date,
      // status,
    };
    // return await axios.get(`${PYTHON_BASE_URL}/get_chroplet`, { params })
    return await axios.get(
      `${import.meta.env.VITE_AI_ENGINE_BASE_URL}/camera_backend/v2/stream/camera_number_manager?kind=all`, {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
      }
    }
    );
  }
  async getProvinceChroplethData(start_date, end_date, testData) {
    const params = {
      shapefile: "state",
      // col_name: "Name_1_En",
      // test: testData,
      // start_date,
      // end_date,
      // status,
    };
    // return await axios.get(`${PYTHON_BASE_URL}/get_chroplet`, { params })
    return await axios.get(
      `${import.meta.env.VITE_AI_ENGINE_BASE_URL}/camera_backend/v2/stream/camera_number_manager?kind=all`, {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('tokencameratracker')
      }
    }
    );
  }

  // ------------- CAMERA  ----------------

  async getCitiesCameraChroplethData(start_date, end_date, testData) {
    const params = {
      shapefile: "city",
      // col_name: "Name_1_En",
      test: testData,
      start_date,
      end_date,
      // status,
    };
    // return await axios.get(`${PYTHON_BASE_URL}/get_chroplet`, { params })
    return await axios.get(
      `${import.meta.env.VITE_AI_ENGINE_BASE_URL}/camera_analyzer/get_chroplet`,
      { params }
    );
  }

  async getProvinceCameraChroplethData(start_date, end_date, testData) {
    const params = {
      shapefile: "state",
      // col_name: "Name_1_En",
      test: testData,
      start_date,
      end_date,
      // status,
    };
    // return await axios.get(`${PYTHON_BASE_URL}/get_chroplet`, { params })
    return await axios.get(
      `${import.meta.env.VITE_AI_ENGINE_BASE_URL}/camera_analyzer/get_chroplet`,
      { params }
    );
  }
}

const webService = new WebService();

export default webService;
