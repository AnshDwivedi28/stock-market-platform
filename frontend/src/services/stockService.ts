import api from "../api/axios";
import type { Stock } from "../types/stock";


export const getStockSummary =
  async (
    symbol: string
  ) => {

    const response =
      await api.get(
        `/stocks/${symbol}/summary`
      );

    return response.data;
};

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

export const getStockNews =
  async (
    symbol: string
  ) => {

    const response =
      await api.get(
        `/stocks/${symbol}/news`
      );

    return response.data;
};

