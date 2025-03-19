"use client";

import {
  chainBaseUrl,
  getCurrentTPSByChainId,
} from "@/services/finternet-indexer";
import { pollApi } from "@/services/utils";
import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ShardOverview() {
  const [data, setData] = useState([
    { name: "Shard A", tps: 2200 },
    { name: "Shard B", tps: 2150 },
    { name: "Shard C", tps: 2300 },
    { name: "Shard D", tps: 2180 },
    { name: "Shard E", tps: 2170 },
  ]);

  useEffect(() => {
    let tpsPollingId: NodeJS.Timeout;
    let transactionPollingId: NodeJS.Timeout;
    let totalTransactionPollingId: NodeJS.Timeout;
    let successfullTransactionPollingId: NodeJS.Timeout;
    let transactionVolumePollingId: NodeJS.Timeout;

    const setUpPolling = async () => {
      const [a, b, c, d, e] = await Promise.allSettled([
        pollApi(
          () =>
            getCurrentTPSByChainId(
              chainBaseUrl.CHAIN_ONE.id,
              chainBaseUrl.CHAIN_ONE.url 
            ),
          3 * 1000,
          (data) => {
            setData((prev) => {
              const updatedData = [...prev];
              updatedData[0] = {
                ...updatedData[0],
                tps: data,
              };

              return updatedData;
            });
          }
        ),
        pollApi(
          () =>
            getCurrentTPSByChainId(
              chainBaseUrl.CHAIN_TWO.id,
              chainBaseUrl.CHAIN_TWO.url
            ),
          3 * 1000,
          (data) => {
            setData((prev) => {
              const updatedData = [...prev];
              updatedData[1] = {
                ...updatedData[1],
                tps: data,
              };

              return updatedData;
            });
          }
        ),
        pollApi(
          () =>
            getCurrentTPSByChainId(
              chainBaseUrl.CHAIN_THREE.id,
              chainBaseUrl.CHAIN_THREE.url
            ),
          3 * 1000,
          (data) => {
            setData((prev) => {
              const updatedData = [...prev];
              updatedData[2] = {
                ...updatedData[2],
                tps: data,
              };

              return updatedData;
            });
          }
        ),
        pollApi(
          () =>
            getCurrentTPSByChainId(
              chainBaseUrl.CHAIN_FOUR.id,
              chainBaseUrl.CHAIN_FOUR.url
            ),
          3 * 1000,
          (data) => {
            setData((prev) => {
              const updatedData = [...prev];
              updatedData[3] = {
                ...updatedData[3],
                tps: data,
              };

              return updatedData;
            });
          }
        ),
        pollApi(
          () =>
            getCurrentTPSByChainId(
              chainBaseUrl.CHAIN_FIVE.id,
              chainBaseUrl.CHAIN_FIVE.url
            ),
          3 * 1000,
          (data) => {
            setData((prev) => {
              const updatedData = [...prev];
              updatedData[4] = {
                ...updatedData[4],
                tps: data,
              };

              return updatedData;
            });
          }
        ),
      ]);

      if (a.status === "fulfilled") {
        tpsPollingId = a.value;
      }
      if (b.status === "fulfilled") {
        transactionPollingId = b.value;
      }
      if (c.status === "fulfilled") {
        totalTransactionPollingId = c.value;
      }
      if (d.status === "fulfilled") {
        successfullTransactionPollingId = d.value;
      }
      if (e.status === "fulfilled") {
        transactionVolumePollingId = e.value;
      }
    };

    setUpPolling();

    // const interval = setInterval(() => {
    //   setData((prev) =>
    //     prev.map((item) => ({
    //       ...item,
    //       tps: Math.max(
    //         1800,
    //         Math.min(2500, item.tps + (Math.random() * 200 - 100))
    //       ),
    //       load: Math.max(
    //         50,
    //         Math.min(90, item.load + (Math.random() * 10 - 5))
    //       ),
    //     }))
    //   );
    // }, 3000);

    return () => {
      clearInterval(transactionPollingId);
      clearInterval(tpsPollingId);
      clearInterval(totalTransactionPollingId);
      clearInterval(successfullTransactionPollingId);
      clearInterval(transactionVolumePollingId);
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e5e7eb"
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6b7280", fontSize: 12 }}
              domain={[0, 3000]}
              tickFormatter={(value) =>
                value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value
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
              formatter={(value: number) => [
                `${value.toLocaleString()} TPS`,
                "Performance",
              ]}
            />
            <Bar dataKey="tps" radius={[4, 4, 0, 0]}>
              {/* {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.load > 80 ? "#f59e0b" : "#3b82f6"}
                />
              ))} */}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="gap-4 grid grid-cols-5">
        {data.map((shard, index) => (
          <div key={index} className="bg-gray-50 p-3 rounded-lg">
            <div className="font-medium text-gray-900 text-sm">
              {shard.name}
            </div>
            <div className="flex justify-between items-center mt-1">
              <div className="text-gray-500 text-xs">Load:</div>
              {/* <div className="font-medium text-gray-900 text-xs">
                {Math.round(shard.load)}%
              </div> */}
            </div>
            {/* <div className="bg-gray-200 mt-1 rounded-full w-full h-1.5">
              <div
                className={`h-1.5 rounded-full ${
                  shard.load > 80 ? "bg-amber-500" : "bg-blue-600"
                }`}
                style={{ width: `${shard.load}%` }}
              ></div>
            </div> */}
          </div>
        ))}
      </div>
    </div>
  );
}
