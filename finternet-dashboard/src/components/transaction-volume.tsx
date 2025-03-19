"use client";

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { parse, format } from "date-fns";
import { toZonedTime } from "date-fns-tz";

function convertToHHMM(timestamp: string): string {
  const timeZone = "Asia/Kolkata"; // IST Timezone

  // Parse the date string (without 'IST') into a Date object
  const date = parse(
    timestamp.replace(" IST", ""),
    "yyyy-MM-dd HH:mm:ss.SSS",
    new Date()
  );

  // Convert to IST timezone
  const zonedDate = toZonedTime(date, timeZone);

  // Format the date to "HH:mm"
  return format(zonedDate, "HH:mm");
}

interface TransactionVolumeProps {
  transactionVolume: {
    successful_txns: number;
    total_txns: number;
    timestamp: string;
  }[];
}

export default function TransactionVolume({
  transactionVolume,
}: TransactionVolumeProps) {
  // Generate 24-hour data with a realistic pattern
  const chartData = useMemo(() => {
    Array.from({ length: 24 }, (_, i) => {
      // Create a realistic pattern with peak hours
      const hour = i;
      const baseValue = 8000;
      let multiplier = 1;

      // Morning peak (8-10 AM)
      if (hour >= 8 && hour <= 10) {
        multiplier = 1.5;
      }
      // Lunch time dip (12-1 PM)
      else if (hour >= 12 && hour <= 13) {
        multiplier = 0.8;
      }
      // Afternoon peak (2-5 PM)
      else if (hour >= 14 && hour <= 17) {
        multiplier = 1.3;
      }
      // Evening activity (7-9 PM)
      else if (hour >= 19 && hour <= 21) {
        multiplier = 1.2;
      }
      // Night time (11 PM - 5 AM)
      else if (hour >= 23 || hour <= 5) {
        multiplier = 0.6;
      }

      // Add some randomness
      const randomFactor = 0.9 + Math.random() * 0.2;
      const value = Math.floor(baseValue * multiplier * randomFactor);

      return {
        hour: hour.toString().padStart(2, "0") + ":00",
        tps: value,
        volume: value * 60 * 60, // Transactions per hour
      };
    });

    const data = transactionVolume.map((tx) => ({
      hour: convertToHHMM(tx.timestamp),
      tps: tx.successful_txns,
      volume: tx.successful_txns * 60 * 60, // Transactions per hour
    }));

    return data;
  }, [transactionVolume]);

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e5e7eb"
          />
          <XAxis
            dataKey="hour"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6b7280", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#6b7280", fontSize: 12 }}
            tickFormatter={(value) =>
              value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value
            }
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              borderColor: "#e5e7eb",
              borderRadius: "0.375rem",
              boxShadow:
                "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
            }}
            formatter={(value: number) => [value.toLocaleString(), "TPS"]}
            labelFormatter={(label) => `Time: ${label}`}
          />
          <Area
            type="monotone"
            dataKey="tps"
            stroke="#3b82f6"
            fillOpacity={1}
            fill="url(#volumeGradient)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
