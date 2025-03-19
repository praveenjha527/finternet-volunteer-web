"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function TransactionChart() {
  const [data, setData] = useState<{ block: number; transactions: number }[]>(
    []
  );

  useEffect(() => {
    // Generate initial data with a pattern that looks good visually
    const initialData = Array.from({ length: 30 }, (_, i) => {
      // Create a wave pattern for visual appeal
      const baseValue = 18000;
      const amplitude = 2000;
      const value =
        baseValue + Math.sin(i * 0.5) * amplitude + Math.random() * 800;

      return {
        block: 1000 + i,
        transactions: Math.floor(value),
      };
    });
    setData(initialData);

    // Update data every 5 seconds
    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData.slice(1)];
        const lastBlock = prevData[prevData.length - 1].block;
        const baseValue = 18000;
        const amplitude = 2000;
        const value =
          baseValue +
          Math.sin(newData.length * 0.5) * amplitude +
          Math.random() * 800;

        newData.push({
          block: lastBlock + 1,
          transactions: Math.floor(value),
        });
        return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-[250px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#f0f0f0"
          />
          <XAxis
            dataKey="block"
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `#${value}`}
            tick={{ fontSize: 12, fill: "#94a3b8" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#94a3b8" }}
            tickFormatter={(value) =>
              value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value
            }
            domain={[15000, "dataMax + 1000"]}
          />
          <Tooltip
            cursor={{ fill: "rgba(59, 130, 246, 0.1)" }}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-white shadow-lg p-3 border border-slate-200 rounded-lg">
                    <p className="font-medium text-slate-700 text-sm">
                      Block #{payload[0].payload.block}
                    </p>
                    <p className="font-semibold text-blue-600 text-sm">
                      {payload[0].value?.toLocaleString()} transactions
                    </p>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar
            dataKey="transactions"
            fill="rgba(59, 130, 246, 0.8)"
            radius={[4, 4, 0, 0]}
            barSize={12}
            animationDuration={300}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
