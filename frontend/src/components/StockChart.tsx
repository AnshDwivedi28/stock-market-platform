import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type {
  PricePoint,
} from "../types/chart";

interface Props {
  data: PricePoint[];
}

function StockChart({
  data,
}: Props) {

  return (
    <div
      className="w-full h-[400px]"
    >

      <ResponsiveContainer>

        <LineChart
          data={data}
        >

          <XAxis
            dataKey="date"
          />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="close"
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default StockChart;