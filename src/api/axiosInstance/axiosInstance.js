import axios from "axios";
import api from "../api";


let axiosInstance = axios.create(
    {
        baseURL : api,
        headers : {
            "Content-Type" : "application/json"
          },
    }
)
axiosInstance.interceptors.request.use(
    async function (config) {
        const token = sessionStorage.getItem("tokenValue") || localStorage.getItem("tokenValue");
        //console.log("token",token);
        if(token) {    
            config.headers.Authorization = `Bearer ${token}`
        }
        return config;
    },
    function (err){
        return Promise.reject(err)
    }
);

export default axiosInstance

