import api from "../api/axios";

export const getPortfolio =
  async (
    userId: number
  ) => {

    const response =
      await api.get(
        `/portfolio/${userId}`
      );

    return response.data;
};