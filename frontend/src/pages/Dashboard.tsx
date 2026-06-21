import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import TrendingStocks
  from "../components/TrendingStocks";

function Dashboard() {

  const navigate =
    useNavigate();

  const [symbol, setSymbol] =
    useState("");

  const handleSearch =
    () => {

      if (!symbol)
        return;

      navigate(
        `/stocks/${symbol.toUpperCase()}`
      );
    };

  return (
    <div className="text-white">

      <h1 className="text-4xl font-bold mb-8">
        Stock Dashboard
      </h1>

      <div className="flex gap-4">

        <input
          value={symbol}
          onChange={(e) =>
            setSymbol(
              e.target.value
            )
          }
          placeholder="AAPL"
          className="p-3 rounded text-black"
        />

        <button
          onClick={
            handleSearch
          }
          className="bg-blue-600 px-6 rounded"
        >
          Search
        </button>

      </div>

      <TrendingStocks />

    </div>
  );
}

export default Dashboard;