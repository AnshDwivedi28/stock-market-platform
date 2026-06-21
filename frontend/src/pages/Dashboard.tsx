import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

function Dashboard() {

  const navigate =
    useNavigate();

  const [symbol, setSymbol] =
    useState("");

  const handleSearch =
    () => {

      if (!symbol) return;

      navigate(
        `/stocks/${symbol}`
      );
    };

  return (
    <div className="text-white">

      <h1 className="text-4xl font-bold mb-8">
        Stock Dashboard
      </h1>

      <div className="flex gap-4">

        <input
          className="p-3 text-black rounded"
          placeholder="AAPL"
          value={symbol}
          onChange={(e) =>
            setSymbol(
              e.target.value
            )
          }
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

    </div>
  );
}

export default Dashboard;