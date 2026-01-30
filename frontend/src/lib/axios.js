import axios from "axios";
//Axios, which is a popular JavaScript library used for making HTTP requests

export const axiosInstance = axios.create({
  baseURL: import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api",
  withCredentials: true,//enables sending cookies and authentication headers
});
