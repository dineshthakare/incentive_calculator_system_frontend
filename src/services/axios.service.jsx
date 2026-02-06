import axios from "axios";

const axiosService = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api",
  withCredentials: true,
});

axiosService.interceptors.request.use((config) => {
  // Let browser set multipart boundaries automatically
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  } else {
    config.headers["Content-Type"] = "application/json";
  }
  return config;
});

export default axiosService;


