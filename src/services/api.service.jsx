import axiosService from "./axios.service";

const handleCalculate = async () => {
  const response = await axiosService.post("/calculate");
  console.log('response: ', response);
  return response.data; 
};

const getResults =  async (page = 1, limit = 10) => {
  const response = await axiosService.get(
    `/results?page=${page}&limit=${limit}`
  );
  return response.data;
}

const handleUploadRules = async (data) =>{
    const response = await axiosService.post("/upload/rules", data);
    return response.data;
}

const handleUploadSales = async (data) =>{
    const response = await axiosService.post("/upload/sales", data);
    return response.data;
}

const ApiService = {
    handleCalculate,
    getResults,
    handleUploadRules,
    handleUploadSales,
}

export default ApiService;