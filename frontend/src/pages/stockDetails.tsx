import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import {
  getStock,
  getStockHistory,
} from "../services/stockService";

import type {
  Stock,
} from "../types/stock";

import type {
  PricePoint,
} from "../types/chart";

import StockChart
  from "../components/StockChart";

function StockDetails() {

  const { symbol } =
    useParams();

  const [stock, setStock] =
    useState<Stock | null>(
      null
    );

  const [history, setHistory] =
    useState<PricePoint[]>(
      []
    );

  useEffect(() => {

    const loadData =
      async () => {

        if (!symbol)
          return;

        const stockData =
          await getStock(
            symbol
          );

        const historyData =
          await getStockHistory(
            symbol
          );

        setStock(
          stockData
        );

        setHistory(
          historyData
        );
      };

    loadData();

  }, [symbol]);

  if (!stock)
    return (
      <div>
        Loading...
      </div>
    );

  return (
    <div className="text-white">

      <h1 className="text-4xl font-bold mb-6">
        {stock.name}
      </h1>

      <p>
        Price:
        ${stock.price}
      </p>

      <p>
        Sector:
        {stock.sector}
      </p>

      <p>
        Market Cap:
        {stock.market_cap}
      </p>

      <div className="mt-10">

        <StockChart
          data={history}
        />

      </div>

    </div>
  );
}

export default StockDetails;