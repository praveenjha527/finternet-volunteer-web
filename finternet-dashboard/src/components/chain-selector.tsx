"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Database } from "lucide-react";

interface ChainSelectorProps {
  selectedChain: string;
  onSelectChain: (chain: string) => void;
}

export default function ChainSelector({
  selectedChain,
  onSelectChain,
}: ChainSelectorProps) {
  const chains = [
    { id: "all", name: "All Chains" },
    { id: "1", name: "Chain 1" },
    { id: "2", name: "Chain 2" },
    { id: "3", name: "Chain 3" },
    { id: "4", name: "Chain 4" },
    { id: "5", name: "Chain 5" },
  ];

  return (
    <Card className="shadow-md border-slate-200">
      <CardContent className="p-4">
        <div className="flex items-center mb-3">
          <Database className="mr-2 w-5 h-5 text-blue-600" />
          <h3 className="font-medium text-slate-700">Select Chain</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {chains.map((chain) => (
            <Button
              key={chain.id}
              variant={selectedChain === chain.id ? "default" : "outline"}
              className={
                selectedChain === chain.id
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-600"
              }
              onClick={() => onSelectChain(chain.id)}
            >
              {chain.name}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
