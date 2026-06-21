

import api from "../api/axios";
import type {
    RegisterData,
    LoginData,
    LoginResponse,
} from "../types/auth";


export const registerUser = async (
  userData: RegisterData
) => {
  const response = await api.post(
    "/auth/register",
    userData
  );

  return response.data;
};

export const loginUser = async (
  userData: LoginData
) => {
  const response =
    await api.post<LoginResponse>(
      "/auth/login",
      userData
    );

  return response.data;
};