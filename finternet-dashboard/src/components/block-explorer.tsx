"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import TransactionList from "@/components/transaction-list";
import BlockStats from "@/components/block-stats";
import TransactionChart from "@/components/transaction-chart";
import ChainSelector from "@/components/chain-selector";
import NetworkStats from "@/components/network-stats";
import { generateMockTransactions } from "@/lib/mock-data";
import type { TransactionV2 } from "@/lib/types";

export default function BlockExplorer() {
  const [selectedChain, setSelectedChain] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [transactions, setTransactions] = useState<TransactionV2[]>([]);
  const [latestBlockNumber, setLatestBlockNumber] = useState<number>(1024);
  const [blockTime, setBlockTime] = useState<string>("2 seconds ago");
  const [transactionCount, setTransactionCount] = useState<number>(19223);
  const [tps, setTps] = useState<number>(2200);

  useEffect(() => {
    // Generate mock transactions based on the scenarios described
    const mockData = generateMockTransactions(selectedChain);
    setTransactions(mockData);

    // Update block stats
    setLatestBlockNumber((prev) => prev + 1);
    setBlockTime("2 seconds ago");
    setTransactionCount(mockData.length);

    // Calculate TPS based on chain selection
    if (selectedChain === "all") {
      setTps(11000); // 5 chains * 2200 TPS
    } else {
      setTps(2200); // Single chain TPS
    }

    // Simulate new blocks coming in
    const interval = setInterval(() => {
      const newMockData = generateMockTransactions(selectedChain);
      setTransactions(newMockData);
      setLatestBlockNumber((prev) => prev + 1);
      setBlockTime("2 seconds ago");
      setTransactionCount(newMockData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [selectedChain]);

  const filteredTransactions = transactions.filter((tx) => {
    if (!searchQuery) return true;

    return (
      tx.hash.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.from.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.to.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-8 mx-auto container">
      <div className="py-10 text-center">
        <h1 className="bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 font-bold text-transparent text-5xl">
          Finternet Explorer
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 text-xl">
          An open source blockchain explorer for the Finternet network with
          rootVX chains
        </p>
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="left-0 absolute inset-y-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-5 h-5 text-slate-400" />
        </div>
        <Input
          className="shadow-sm py-6 pl-10 border-slate-300 focus-visible:ring-blue-500 text-lg"
          placeholder="Search by transaction hash, address, or block number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <NetworkStats
        stats={{
          tps,
          totalTransactions: 500,
          avgAmount: 500,
          crossGeoPercent: 5,
        }}
      />

      <ChainSelector
        selectedChain={selectedChain}
        onSelectChain={setSelectedChain}
      />

      <Card className="shadow-md border-slate-200">
        <CardHeader className="bg-slate-50 border-slate-100 border-b rounded-t-lg">
          <CardTitle className="font-medium text-slate-700 text-center">
            TRANSACTION ACTIVITY
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <TransactionChart />
        </CardContent>
      </Card>

      <BlockStats
        latestBlockNumber={latestBlockNumber}
        blockTime={blockTime}
        transactionCount={transactionCount}
        tps={tps}
      />

      <Card className="shadow-md border-slate-200 overflow-hidden">
        <CardHeader className="bg-slate-50 border-slate-100 border-b">
          <CardTitle className="text-slate-700">Latest Transactions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <TransactionList transactions={filteredTransactions} />
        </CardContent>
      </Card>
    </div>
  );
}
