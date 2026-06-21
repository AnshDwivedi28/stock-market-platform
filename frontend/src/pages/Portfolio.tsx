import {
  useEffect,
  useState,
} from "react";

import {
  getPortfolio,
} from "../services/portfolioService";

import type {
  PortfolioPosition,
} from "../types/portfolio";

function Portfolio() {

  const [
    positions,
    setPositions
  ] = useState<
    PortfolioPosition[]
  >([]);

  useEffect(() => {

    const fetchData =
      async () => {

        const data =
          await getPortfolio(
            1
          );

        setPositions(
          data
        );
      };

    fetchData();

  }, []);

  return (

    <div className="text-white">

      <h1 className="text-4xl font-bold mb-8">
        Portfolio
      </h1>

      <div className="space-y-4">

        {positions.map(
          (position) => (

            <div
              key={
                position.symbol
              }
              className="bg-slate-800 p-4 rounded"
            >

              <h2 className="text-xl font-bold">
                {
                  position.symbol
                }
              </h2>

              <p>
                Quantity:
                {" "}
                {
                  position.quantity
                }
              </p>

              <p>
                Buy Price:
                {" "}
                $
                {
                  position.buy_price
                }
              </p>

              <p>
                Current Price:
                {" "}
                $
                {
                  position.current_price
                }
              </p>

              <p>
                Profit:
                {" "}
                $
                {
                  position.profit
                }
              </p>

            </div>
          )
        )}

      </div>

    </div>
  );
}

export default Portfolio;