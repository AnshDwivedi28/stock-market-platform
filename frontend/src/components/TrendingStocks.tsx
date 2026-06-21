import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  getTrendingStocks,
} from "../services/stockService";

import type {
  TrendingStock,
} from "../types/trending";

function TrendingStocks() {

  const navigate =
    useNavigate();

  const [stocks, setStocks] =
    useState<
      TrendingStock[]
    >([]);

  useEffect(() => {

    const fetchData =
      async () => {

        const data =
          await getTrendingStocks();

        setStocks(data);
      };

    fetchData();

  }, []);

  return (
    <div className="mt-10">

      <h2 className="text-2xl font-bold mb-4">
        Trending Stocks
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {stocks.map(
          (stock) => (

            <div
              key={
                stock.symbol
              }
              onClick={() =>
                navigate(
                  `/stocks/${stock.symbol}`
                )
              }
              className="bg-slate-800 p-4 rounded cursor-pointer hover:bg-slate-700"
            >

              <h3 className="font-bold">
                {stock.symbol}
              </h3>

              <p>
                {stock.name}
              </p>

              <p>
                $
                {stock.price}
              </p>

            </div>
          )
        )}

      </div>

    </div>
  );
}

export default TrendingStocks;