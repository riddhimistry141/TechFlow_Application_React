//import React from 'react'
import axios from "axios";
import { getToken } from "../utils/token";

// Axios instance configured for the task management backend.
const axiosInstance = axios.create({
    baseURL: "https://intern-crud-task-api.onrender.com/api/",
    headers: {
      "Content-Type": "application/json",
    },
});

// Attach auth token automatically to every request when available.
axiosInstance.interceptors.request.use(
    (config) => {
        const token = getToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default axiosInstance;