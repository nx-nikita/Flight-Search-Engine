import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Flight } from "../types/flight";

interface Props {
  flights: Flight[];
}

export const PriceGraph = ({ flights }: Props) => {
  const [chartData, setChartData] = useState<
    { stops: number; price: number }[]
  >([]);

  useEffect(() => {
    if (!flights || flights.length === 0) {
      setChartData([]);
      return;
    }

    const data = flights.map((flight) => ({
      stops: flight.stops,
      price: Number(flight.price),
    }));

    setChartData(data);
  }, [flights]); // 🔥 live updates when filters change

  if (chartData.length === 0) return null;

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">
      <h3 className="font-semibold mb-2">Price Trend</h3>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={chartData}>
          <XAxis dataKey="stops" label={{ value: "Stops", position: "insideBottom" }} />

          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
