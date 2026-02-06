import axios from "axios";

const axiosService = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:5000/api",
  withCredentials: true,
});

// Request interceptor 
axiosService.interceptors.request.use((config) => {
  // Let browser set multipart boundaries automatically
  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
  } else {
    config.headers["Content-Type"] = "application/json";
  }
  return config;
});


// Response interceptor for handling API responses and errors
axiosService.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const response = {
      status: "failure",
      message: "An error occurred",
      data: null,
    };

    if (error.code === "ERR_NETWORK") {
      // Handle network errors
      response.message = "Server Unavailable, Please try again later.";
    } else if (error.response?.status === 500) {
      // Handle server errors
      response.message =
        error.response.data?.message || "Server error occurred.";
      response.data = error.response.data?.data || null;
    } else {
      // Handle other types of errors
      response.message = error.response?.data?.message || error.message;
    }

    return Promise.reject(response);
  }
);


export default axiosService;


