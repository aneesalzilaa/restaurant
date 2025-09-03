import axios from "axios";

const APP_URL = "http://localhost:5001";


export const App_API = axios.create({
  baseURL: APP_URL,
  headers: {
    "Content-Type": "application/json",
  },
});