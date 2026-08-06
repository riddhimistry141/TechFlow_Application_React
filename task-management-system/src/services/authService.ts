//import React from 'react'
import axiosInstance from "../api/axios";
import type { RegisterRequest,RegisterResponse, LoginRequest, LoginResponse } from "../types/auth";

// Auth service: simple wrappers around login and signup API calls.
export const login = async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await axiosInstance.post<LoginResponse>("/auth/login", data);

    return response.data;
}

export const register = async (data: RegisterRequest): Promise<RegisterResponse> => {
    const response = await axiosInstance.post<RegisterResponse>("/auth/signup", data)

    return response.data;
}