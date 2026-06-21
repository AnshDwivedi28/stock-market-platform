import api from "../api/axios";
import type { Stock } from "../types/stock";

export const getStock = async (
  symbol: string
) => {
  const response =
    await api.get<Stock>(
      `/stocks/${symbol}`
    );

  return response.data;
};
export const getStockHistory =
  async (
    symbol: string
  ) => {

    const response =
      await api.get(
        `/stocks/${symbol}/history`
      );

    return response.data;
};

export const getTrendingStocks =
  async () => {

    const response =
      await api.get(
        "/stocks/trending/list"
      );

    return response.data;
};