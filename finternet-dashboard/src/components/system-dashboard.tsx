"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, ArrowUpDown, RefreshCw, Loader2 } from "lucide-react";
import TransactionList from "@/components/transaction-list";
import TransactionVolume from "@/components/transaction-volume";
import PerformanceMetrics from "@/components/performance-metrics";
import ShardOverview from "@/components/shard-overview";
import InfrastructureMetrics from "@/components/infrastructure-metrics";
import TransactionDetail from "@/components/transaction-detail";
import type { TransactionV2 } from "@/lib/types";
import { pollApi } from "@/services/utils";
import {
  getCurrentTPS,
  getLatestTransactions,
  getSuccessfulTransfers,
  getTotalTransfers,
  getTransactionVolume,
} from "@/services/finternet-indexer";
import { cn } from "@/lib/utils";

export default function SystemDashboard() {
  const [transactions, setTransactions] = useState<TransactionV2[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTransaction, setSelectedTransaction] =
    useState<TransactionV2 | null>(null);
  const [stats, setStats] = useState({
    tps: 11000,
    totalTransactions: 1458976,
    avgAmount: 750,
    memoryUtilization: 68,
    cpuUtilization: 72,
    concurrencyLevel: 8500,
    latency: 35,
    diskIO: 320,
    networkUsage: 450,
    uptime: 168,
    tpsLast10Min: Array.from(
      { length: 10 },
      () => Math.floor(Math.random() * 2000) + 10000
    ),
    tpsLast1Hour: Array.from(
      { length: 12 },
      () => Math.floor(Math.random() * 3000) + 9000
    ),
    successfulTransactions: 1432567,
    failedTransactions: 0,
    pendingTransactions: 0,
  });
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [activeTab, setActiveTab] = useState("transactions");

  const [loading, setLoading] = useState(true);

  const [transactionVolume, setTransactionVolume] = useState<
    {
      successful_txns: number;
      total_txns: number;
      timestamp: string;
    }[]
  >([]);

  useEffect(() => {
    if (!isAutoRefresh) return;

    let tpsPollingId: NodeJS.Timeout;
    let transactionPollingId: NodeJS.Timeout;
    let totalTransactionPollingId: NodeJS.Timeout;
    let successfullTransactionPollingId: NodeJS.Timeout;
    let transactionVolumePollingId: NodeJS.Timeout;

    const setUpPolling = async () => {
      const [a, b, c, d, e] = await Promise.allSettled([
        pollApi(getCurrentTPS, 1000, (data) => {
          setStats((prev) => ({ ...prev, tps: data }));
        }),
        pollApi<{ Transaction: TransactionV2 }[]>(
          getLatestTransactions,
          1 * 1000,
          (data) => {
            const transactions = data.map((item) => ({
              ...item.Transaction,
              timestamp: new Date(),
              receiverCurrency: "EUR",
              senderCurrency: "EUR",
            }));

            setTransactions(transactions);
            setLoading(false);
          }
        ),
        pollApi<number>(getSuccessfulTransfers, 3 * 1000, (data) => {
          setStats((prev) => ({
            ...prev,
            successfulTransactions: data,
            failedTransactions: prev.totalTransactions - data,
            pendingTransactions: 0,
          }));
        }),
        pollApi<
          {
            successful_txns: number;
            total_txns: number;
            timestamp: string;
          }[]
        >(getTransactionVolume, 5 * 1000, (data) => {
          setTransactionVolume(data);
        }),
        pollApi<number>(getTotalTransfers, 2 * 1000, (data) => {
          setStats((prev) => ({ ...prev, totalTransactions: data }));
        }),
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

      // tpsPollingId = await pollApi<any>(getCurrentTPS, 1000, (data) => {
      //   setStats((prev) => ({ ...prev, tps: data }));
      // });

      // transactionPollingId = await pollApi<{ Transaction: TransactionV2 }[]>(
      //   getLatestTransactions,
      //   1 * 1000,
      //   (data) => {
      //     const transactions = data.map((item) => ({
      //       ...item.Transaction,
      //       timestamp: new Date(),
      //       receiverCurrency: "EUR",
      //       senderCurrency: "EUR",
      //     }));

      //     setTransactions(transactions);
      //     setLoading(false);
      //   }
      // );

      // successfullTransactionPollingId = await pollApi<number>(
      //   getSuccessfulTransfers,
      //   3 * 1000,
      //   (data) => {
      //     setStats((prev) => ({
      //       ...prev,
      //       successfulTransactions: data,
      //       failedTransactions: prev.totalTransactions - data,
      //       pendingTransactions: 0,
      //     }));
      //   }
      // );

      // transactionVolumePollingId = await pollApi<
      //   {
      //     successful_txns: number;
      //     total_txns: number;
      //     timestamp: string;
      //   }[]
      // >(getTransactionVolume, 5 * 1000, (data) => {
      //   setTransactionVolume(data);
      // });

      // totalTransactionPollingId = await pollApi<number>(
      //   getTotalTransfers,
      //   2 * 1000,
      //   (data) => {
      //     setStats((prev) => ({ ...prev, totalTransactions: data }));
      //   }
      // );
    };

    try {
      setUpPolling();
    } catch (error) {
      console.log({ error });
    }

    // Generate initial transactions
    // const initialTransactions = generateMockTransactions("all", 50);
    // setTransactions(initialTransactions);

    // // Update transactions every 2 seconds
    // const interval = setInterval(() => {
    //   const newTransactions = generateMockTransactions("all", 5);

    //   setTransactions((prev) => {
    //     const combined = [...newTransactions, ...prev].slice(0, 100);
    //     return combined;
    //   });

    //   // Update stats with slight variations
    //   setStats((prev) => {
    //     const newTps = Math.floor(Math.random() * 500) + 10800;

    //     // Update TPS history
    //     const newTpsLast10Min = [...prev.tpsLast10Min.slice(1), newTps];
    //     const newTpsLast1Hour = [...prev.tpsLast1Hour];

    //     // Only update the hourly data every 5 updates (10 seconds)
    //     if (Math.random() > 0.8) {
    //       newTpsLast1Hour.push(newTps);
    //       newTpsLast1Hour.shift();
    //     }

    //     return {
    //       tps: newTps,
    //       totalTransactions: prev.totalTransactions + newTransactions.length,
    //       avgAmount: Math.floor(Math.random() * 100) + 700,
    //       memoryUtilization: Math.min(
    //         100,
    //         Math.max(50, prev.memoryUtilization + (Math.random() * 6 - 3))
    //       ),
    //       cpuUtilization: Math.min(
    //         100,
    //         Math.max(50, prev.cpuUtilization + (Math.random() * 6 - 3))
    //       ),
    //       concurrencyLevel: Math.floor(Math.random() * 500) + 8300,
    //       latency: Math.min(
    //         100,
    //         Math.max(20, prev.latency + (Math.random() * 10 - 5))
    //       ),
    //       diskIO: Math.min(
    //         500,
    //         Math.max(200, prev.diskIO + (Math.random() * 40 - 20))
    //       ),
    //       networkUsage: Math.min(
    //         1000,
    //         Math.max(300, prev.networkUsage + (Math.random() * 50 - 25))
    //       ),
    //       uptime: prev.uptime,
    //       tpsLast10Min: newTpsLast10Min,
    //       tpsLast1Hour: newTpsLast1Hour,
    //       successfulTransactions:
    //         prev.successfulTransactions + Math.floor(Math.random() * 10) + 1,
    //       failedTransactions:
    //         prev.failedTransactions + (Math.random() > 0.9 ? 1 : 0),
    //       pendingTransactions: Math.max(
    //         0,
    //         prev.pendingTransactions + Math.floor(Math.random() * 5) - 2
    //       ),
    //     };
    //   });
    // }, 2000);

    return () => {
      clearInterval(transactionPollingId);
      clearInterval(tpsPollingId);
      clearInterval(totalTransactionPollingId);
      clearInterval(successfullTransactionPollingId);
      clearInterval(transactionVolumePollingId);
    };
  }, [isAutoRefresh]);

  // Filter transactions based on search query
  const filteredTransactions = transactions.filter((tx) => {
    if (!searchQuery) return true;

    return (
      tx.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.to.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.hash.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  // Handle transaction click
  const handleTransactionClick = (transaction: TransactionV2) => {
    setSelectedTransaction(transaction);
  };

  // Close transaction detail
  const handleCloseTransactionDetail = () => {
    setSelectedTransaction(null);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar stats={stats} />

      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <header className="mb-6">
            <div className="flex md:flex-row flex-col justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h1 className="font-bold text-gray-900 text-3xl">
                  Finternet Unified System
                </h1>
                <p className="mt-1 text-gray-500">
                  Real-time transaction monitoring and system metrics
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full text-blue-600">
                  <span className="relative flex w-2.5 h-2.5">
                    <span
                      className={`${
                        isAutoRefresh ? "animate-ping" : ""
                      } absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75`}
                    ></span>
                    <span className="inline-flex relative bg-blue-500 rounded-full w-2.5 h-2.5"></span>
                  </span>
                  <span className="font-medium text-sm">Live</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1"
                  onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      isAutoRefresh ? "animate-spin" : ""
                    }`}
                  />
                  {isAutoRefresh ? "Pause" : "Resume"}
                </Button>
                <div className="font-medium text-blue-600 text-sm">
                  {stats.tps.toLocaleString()} TPS
                </div>
              </div>
            </div>

            <div className="gap-4 grid grid-cols-1 md:grid-cols-3">
              <div className="relative col-span-2">
                <Search className="top-1/2 left-3 absolute text-gray-400 -translate-y-1/2 transform" />
                <Input
                  className="pl-10 border-gray-200"
                  placeholder="Search by VPA, transaction hash..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 border-gray-200">
                  <Filter className="mr-2 w-4 h-4 text-gray-500" />
                  Filter
                </Button>
                <Button variant="outline" className="flex-1 border-gray-200">
                  <ArrowUpDown className="mr-2 w-4 h-4 text-gray-500" />
                  Sort
                </Button>
              </div>
            </div>
          </header>

          <div className="gap-6 grid grid-cols-1 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <PerformanceMetrics stats={stats} />

              <Tabs
                defaultValue="transactions"
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
              >
                <TabsList className="justify-start bg-white border border-gray-200 w-full">
                  <TabsTrigger
                    value="transactions"
                    className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                  >
                    Transactions
                  </TabsTrigger>
                  <TabsTrigger
                    value="volume"
                    className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                  >
                    Volume
                  </TabsTrigger>
                  <TabsTrigger
                    value="infrastructure"
                    className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                  >
                    Infrastructure
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="transactions" className="mt-4">
                  <Card>
                    <CardHeader className="pb-2 border-b">
                      <CardTitle className="font-medium text-gray-900 text-lg">
                        Live Transactions
                      </CardTitle>
                    </CardHeader>
                    <CardContent
                      className={cn("p-0", loading && "flex justify-center")}
                    >
                      {loading ? (
                        <Loader2 className="text-indigo-600 animate-spin animate" />
                      ) : (
                        <TransactionList
                          transactions={filteredTransactions}
                          onTransactionClick={handleTransactionClick}
                        />
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="volume" className="mt-4">
                  <Card>
                    <CardHeader className="pb-2 border-b">
                      <CardTitle className="font-medium text-gray-900 text-lg">
                        Transaction Volume (24h)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4">
                      <TransactionVolume
                        transactionVolume={transactionVolume}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="infrastructure" className="mt-4">
                  <Tabs defaultValue="metrics" className="w-full">
                    <TabsList className="justify-start bg-white border border-gray-200 w-full">
                      <TabsTrigger
                        value="metrics"
                        className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                      >
                        Metrics
                      </TabsTrigger>
                      <TabsTrigger
                        value="shards"
                        className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700"
                      >
                        Shards
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="metrics" className="mt-4">
                      <InfrastructureMetrics stats={stats} />
                    </TabsContent>

                    <TabsContent value="shards" className="mt-4">
                      <Card>
                        <CardHeader className="pb-2 border-b">
                          <CardTitle className="font-medium text-gray-900 text-lg">
                            Shard Overview
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4">
                          <ShardOverview />
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-2 border-b">
                  <CardTitle className="font-medium text-gray-900 text-lg">
                    System Highlights
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="text-gray-500 text-sm">
                        Total Transactions
                      </div>
                      <div className="font-medium text-gray-900">
                        {stats.totalTransactions.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-gray-500 text-sm">Success Rate</div>
                      <div className="font-medium text-gray-900">
                        {(
                          (stats.successfulTransactions /
                            (stats.totalTransactions +
                              stats.failedTransactions)) *
                          100
                        ).toFixed(2)}
                        %
                      </div>
                    </div>
                    <div className="pt-2">
                      <div className="bg-gray-100 rounded-full w-full h-2">
                        <div
                          className="bg-blue-600 rounded-full h-2 transition-all duration-500 ease-in-out"
                          style={{
                            width: `${
                              (stats.successfulTransactions /
                                (stats.successfulTransactions +
                                  stats.failedTransactions)) *
                              100
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2 border-b">
                  <CardTitle className="font-medium text-gray-900 text-lg">
                    Transaction Status (24 hour)
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="bg-green-500 mr-2 rounded-full w-3 h-3"></div>
                        <div className="text-gray-500 text-sm">Successful</div>
                      </div>
                      <div className="font-medium text-gray-900">
                        {stats.successfulTransactions.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="bg-red-500 mr-2 rounded-full w-3 h-3"></div>
                        <div className="text-gray-500 text-sm">Failed</div>
                      </div>
                      <div className="font-medium text-gray-900">
                        {stats.failedTransactions.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="bg-amber-500 mr-2 rounded-full w-3 h-3"></div>
                        <div className="text-gray-500 text-sm">Pending</div>
                      </div>
                      <div className="font-medium text-gray-900">
                        {stats.pendingTransactions.toLocaleString()}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedTransaction && (
          <TransactionDetail
            transaction={selectedTransaction}
            onClose={handleCloseTransactionDetail}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
