import api from "../api/axios";

export const addToWatchlist =
  async (
    symbol: string,
    userId: number
  ) => {

    const response =
      await api.post(
        "/watchlist/add",
        {
          symbol,
          user_id: userId,
        }
      );

    return response.data;
};

export const getWatchlist =
  async (
    userId: number
  ) => {

    const response =
      await api.get(
        `/watchlist/${userId}`
      );

    return response.data;
};