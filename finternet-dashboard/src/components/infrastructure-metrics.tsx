"use client";

import type React from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Activity,
  Cpu,
  Database,
  HardDrive,
  Wifi,
  Clock,
  CheckCircle,
  XCircle,
  Clock3,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { useEffect, useState } from "react";
import { getLiveTPS } from "@/services/finternet-indexer";

interface InfrastructureMetricsProps {
  stats: {
    memoryUtilization: number;
    cpuUtilization: number;
    concurrencyLevel: number;
    latency: number;
    diskIO: number;
    networkUsage: number;
    uptime: number;
    tps: number;
    tpsLast10Min: number[];
    tpsLast1Hour: number[];
    successfulTransactions: number;
    failedTransactions: number;
    pendingTransactions: number;
  };
}

export default function InfrastructureMetrics({
  stats,
}: InfrastructureMetricsProps) {
  // Generate time labels for the charts
  const [tpsLast10MinData, setTpsLast10MinData] = useState([]);
  const [tpsLast1HourData, setTpsLast1HourData] = useState<
    { tps: number; time: string }[]
  >([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Call the API with a stride value (e.g., 60)
        const responseData = await getLiveTPS(10);
        // Map the API response to the required format for the chart
        const formattedData = responseData.map(
          ([tps, timestamp]: [number, string]) => {
            const dateString = timestamp.replace(" IST", "");
            const date = new Date(dateString);
            if (isNaN(date.getTime())) {
              console.warn("Invalid date:", timestamp);
              return { tps, time: "Invalid date" };
            }
            const hours = date.getHours().toString().padStart(2, "0");
            const minutes = date.getMinutes().toString().padStart(2, "0");
            return { tps, time: `${hours}:${minutes}` };
          }
        );
        setTpsLast10MinData(formattedData);
      } catch (error) {
        console.error("Error fetching live TPS data:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchTPSData = async () => {
      try {
        const responseData = await getLiveTPS(1);

        const formattedData = responseData.map(
          ([tps, timestamp]: [number, string]) => {
            const dateStr = timestamp.replace(" IST", "");
            const date = new Date(dateStr);

            if (isNaN(date.getTime())) {
              console.warn("Invalid date:", timestamp);
              return { tps, time: "Invalid" };
            }

            const hours = date.getHours().toString().padStart(2, "0");
            const minutes = date.getMinutes().toString().padStart(2, "0");
            return { tps, time: `${hours}:${minutes}` };
          }
        );

        setTpsLast1HourData(formattedData);
      } catch (error) {
        console.error("Error fetching TPS data:", error);
      }
    };

    fetchTPSData();
  }, []);
  // const generateTimeLabels = (count: number, interval: string) => {
  //   const now = new Date();
  //   return Array.from({ length: count }).map((_, i) => {
  //     const d = new Date(now);
  //     if (interval === "minute") {
  //       d.setMinutes(now.getMinutes() - (count - i - 1));
  //     } else if (interval === "hour") {
  //       d.setHours(now.getHours() - (count - i - 1));
  //     }
  //     return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  //   });
  // };

  // Generate data for the charts
  // const tpsLast10MinData = stats.tpsLast10Min.map((tps, index) => ({
  //   time: generateTimeLabels(stats.tpsLast10Min.length, "minute")[index],
  //   tps,
  // }));

  // const tpsLast1HourData = stats.tpsLast1Hour.map((tps, index) => ({
  //   time: generateTimeLabels(stats.tpsLast1Hour.length, "hour")[index],
  //   tps,
  // }));

  return (
    <div className="space-y-6">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="justify-start bg-white border border-gray-200 w-full">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="performance"
            className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
          >
            Performance
          </TabsTrigger>
          <TabsTrigger
            value="transactions"
            className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
          >
            Transactions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
            <MetricCard
              title="Memory Utilization"
              value={`${Math.round(stats.memoryUtilization)}%`}
              icon={<HardDrive className="w-5 h-5 text-blue-600" />}
              progress={stats.memoryUtilization}
              progressColor={
                stats.memoryUtilization > 80 ? "bg-amber-600" : "bg-blue-600"
              }
            />

            <MetricCard
              title="CPU Utilization"
              value={`${Math.round(stats.cpuUtilization)}%`}
              icon={<Cpu className="w-5 h-5 text-indigo-600" />}
              progress={stats.cpuUtilization}
              progressColor={
                stats.cpuUtilization > 80 ? "bg-amber-600" : "bg-indigo-600"
              }
            />

            <MetricCard
              title="Disk I/O"
              value={`${stats.diskIO} MB/s`}
              icon={<Database className="w-5 h-5 text-green-600" />}
              progress={(stats.diskIO / 500) * 100}
              progressColor="bg-green-600"
            />

            <MetricCard
              title="Network Usage"
              value={`${stats.networkUsage} MB/s`}
              icon={<Wifi className="w-5 h-5 text-purple-600" />}
              progress={(stats.networkUsage / 1000) * 100}
              progressColor="bg-purple-600"
            />

            <MetricCard
              title="Concurrency Level"
              value={`${stats.concurrencyLevel.toLocaleString()}`}
              icon={<Activity className="w-5 h-5 text-blue-600" />}
              progress={(stats.concurrencyLevel / 10000) * 100}
              progressColor="bg-blue-600"
              max="10,000"
            />

            <MetricCard
              title="Latency"
              value={`${stats.latency} ms`}
              icon={<Clock className="w-5 h-5 text-amber-600" />}
              progress={(stats.latency / 100) * 100}
              progressColor={
                stats.latency > 50 ? "bg-amber-600" : "bg-green-600"
              }
            />
          </div>

          <MetricCard
            title="System Uptime"
            value={`${stats.uptime} hours`}
            icon={<Clock3 className="w-5 h-5 text-green-600" />}
            progress={100}
            progressColor="bg-green-600"
            showProgress={false}
          />
        </TabsContent>

        <TabsContent value="performance" className="space-y-4 mt-4">
          <Card>
            <CardHeader className="pb-2 border-b">
              <CardTitle className="font-medium text-gray-900 text-lg">
                TPS Last 10 Minutes
              </CardTitle>
            </CardHeader>
            {/* <CardContent className="pt-4 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tpsLast10MinData}>
                  <defs>
                    <linearGradient
                      id="tpsGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis
                    dataKey="time"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    domain={[0, "dataMax + 1000"]}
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
                  <Area
                    type="monotone"
                    dataKey="tps"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#tpsGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent> */}
            <CardContent className="pt-4 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tpsLast10MinData}>
                  <defs>
                    <linearGradient
                      id="tpsGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis
                    dataKey="time"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    domain={[0, "dataMax + 1000"]}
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
                  <Area
                    type="monotone"
                    dataKey="tps"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#tpsGradient)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2 border-b">
              <CardTitle className="font-medium text-gray-900 text-lg">
                TPS Last 1 Hour
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tpsLast1HourData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e5e7eb"
                  />
                  <XAxis
                    dataKey="time"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6b7280", fontSize: 12 }}
                    domain={[0, "dataMax + 1000"]}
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
                  <Line
                    type="monotone"
                    dataKey="tps"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="mt-4">
          <div className="gap-4 grid grid-cols-1 md:grid-cols-3">
            <MetricCard
              title="Successful Transactions"
              value={stats.successfulTransactions.toLocaleString()}
              icon={<CheckCircle className="w-5 h-5 text-green-600" />}
              progress={100}
              progressColor="bg-green-600"
              showProgress={false}
            />

            <MetricCard
              title="Failed Transactions"
              value={stats.failedTransactions.toLocaleString()}
              icon={<XCircle className="w-5 h-5 text-red-600" />}
              progress={100}
              progressColor="bg-red-600"
              showProgress={false}
            />

            <MetricCard
              title="Pending Transactions"
              value={stats.pendingTransactions.toLocaleString()}
              icon={<Clock className="w-5 h-5 text-amber-600" />}
              progress={100}
              progressColor="bg-amber-600"
              showProgress={false}
            />
          </div>

          <Card className="mt-4">
            <CardHeader className="pb-2 border-b">
              <CardTitle className="font-medium text-gray-900 text-lg">
                Current TPS
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex justify-center items-center">
                <div className="font-bold text-blue-600 text-5xl">
                  {stats.tps.toLocaleString()}
                </div>
              </div>
              <div className="mt-2 text-gray-500 text-center">
                Transactions Per Second
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  progress: number;
  progressColor: string;
  max?: string;
  showProgress?: boolean;
}

function MetricCard({
  title,
  value,
  icon,
  progress,
  progressColor,
  max,
  showProgress = true,
}: MetricCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center">
            <div className="mr-2">{icon}</div>
            <div className="font-medium text-gray-700 text-sm">{title}</div>
          </div>
          <div className="flex items-center">
            <div className="font-bold text-gray-900 text-lg">{value}</div>
            {max && <div className="ml-1 text-gray-500 text-xs">/ {max}</div>}
          </div>
        </div>

        {showProgress && (
          <Progress
            value={progress}
            className="bg-gray-100 h-1.5"
            indicatorClassName={progressColor}
          />
        )}
      </CardContent>
    </Card>
  );
}
