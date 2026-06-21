import {
  useEffect,
  useState,
} from "react";

import StockSummary
  from "../components/StockSummary";

import {
  getStockSummary
} from "../services/stockService";


import StockNews
  from "../components/StockNews";

import {
  getStockNews
} from "../services/stockService";

import type {
  NewsArticle
} from "../types/news";

import  {
  addToWatchlist,
} from "../services/watchlistService";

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

    const [
  summary,
  setSummary
] = useState("");

  const { symbol } =
    useParams();

    const [news, setNews] =
  useState<
    NewsArticle[]
  >([]);

  const [stock, setStock] =
    useState<Stock | null>(
      null
    );

  const [history, setHistory] =
    useState<PricePoint[]>(
      []
    );

  const handleWatchlist =
  async () => {

    if (!stock)
      return;

    try {

      await addToWatchlist(
        stock.symbol,
        1
      );

      alert(
        "Added to watchlist"
      );

    } catch {

      alert(
        "Failed to add stock"
      );

    }

};

  useEffect(() => {

    const loadData =
      async () => {

        if (!symbol)
          return;
const summaryData =
  await getStockSummary(
    symbol
  );

setSummary(
  summaryData.summary
);
        const stockData =
          await getStock(
            symbol
          );

        const historyData =
          await getStockHistory(
            symbol
          );

          const newsData =
  await getStockNews(
    symbol
  );

setNews(
  newsData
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
      <button
  onClick={
    handleWatchlist
  }
  className="bg-yellow-500 px-4 py-2 rounded mt-4"
>
  ⭐ Add To Watchlist
</button>

      <div className="mt-10">

        <StockChart
          data={history}
        />

      </div>

      <StockNews
  news={news}
/>
<StockSummary
  summary={summary}
/>

    </div>
  );

  
}


export default StockDetails;

