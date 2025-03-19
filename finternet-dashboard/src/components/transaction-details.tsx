"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  X,
  Clock,
  Hash,
  CreditCard,
  Users,
  Globe,
  CheckCircle2,
} from "lucide-react";
import type { Transaction } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

interface TransactionDetailsProps {
  transaction: Transaction;
  onClose: () => void;
}

export default function TransactionDetails({
  transaction,
  onClose,
}: TransactionDetailsProps) {
  return (
    <Card className="bg-slate-800 shadow-xl border-slate-700 overflow-hidden">
      <CardHeader className="flex flex-row justify-between items-center bg-slate-900 border-slate-700 border-b">
        <CardTitle className="font-medium text-lg">
          Transaction Details
        </CardTitle>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </Button>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          <div className="flex justify-between items-center pb-4 border-slate-700 border-b">
            <div className="flex items-center space-x-2">
              <Hash className="w-5 h-5 text-blue-400" />
              <div className="text-slate-400 text-sm">Transaction Hash</div>
            </div>
            <div className="font-mono text-sm">{transaction.hash}</div>
          </div>

          <div className="flex justify-between items-center pb-4 border-slate-700 border-b">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <div className="text-slate-400 text-sm">Timestamp</div>
            </div>
            <div>
              {transaction.timestamp.toLocaleString()} (
              {formatDistanceToNow(transaction.timestamp, { addSuffix: true })})
            </div>
          </div>

          <div className="gap-4 grid grid-cols-1 md:grid-cols-2 pb-4 border-slate-700 border-b">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="text-slate-400 text-sm">From</div>
              </div>
              <div className="bg-slate-900 p-3 rounded-lg">
                <div className="flex items-center">
                  <div className="bg-blue-500 mr-2 rounded-full w-3 h-3"></div>
                  <div className="font-mono text-sm">{transaction.from}</div>
                </div>
                <div className="mt-2 text-slate-400 text-sm">
                  Geo {transaction.fromGeo}
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2 mb-2">
                <div className="text-slate-400 text-sm">To</div>
              </div>
              <div className="bg-slate-900 p-3 rounded-lg">
                <div className="flex items-center">
                  <div className="bg-green-500 mr-2 rounded-full w-3 h-3"></div>
                  <div className="font-mono text-sm">{transaction.to}</div>
                </div>
                <div className="mt-2 text-slate-400 text-sm">
                  Geo {transaction.toGeo}
                </div>
              </div>
            </div>
          </div>

          <div className="gap-4 grid grid-cols-1 md:grid-cols-3 pb-4 border-slate-700 border-b">
            <div>
              <div className="mb-1 text-slate-400 text-sm">Amount</div>
              <div className="font-bold text-xl">
                {transaction.amount.toLocaleString()} FIN
              </div>
            </div>

            <div>
              <div className="mb-1 text-slate-400 text-sm">Chain</div>
              <Badge
                variant="outline"
                className="bg-blue-900/30 border-blue-800 text-blue-400"
              >
                Chain {transaction.chain}
              </Badge>
            </div>

            <div>
              <div className="mb-1 text-slate-400 text-sm">Type</div>
              {transaction.type === "payment" ? (
                <div className="flex items-center">
                  <CreditCard className="mr-1 w-4 h-4 text-purple-400" />
                  <span className="font-medium text-purple-400">Payment</span>
                </div>
              ) : (
                <div className="flex items-center">
                  <Users className="mr-1 w-4 h-4 text-green-400" />
                  <span className="font-medium text-green-400">Payroll</span>
                </div>
              )}
            </div>
          </div>

          <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
            <div>
              <div className="mb-1 text-slate-400 text-sm">
                Geographic Route
              </div>
              <div className="flex items-center">
                <Globe className="mr-1 w-4 h-4 text-blue-400" />
                {transaction.fromGeo === transaction.toGeo ? (
                  <span>Internal (Geo {transaction.fromGeo})</span>
                ) : (
                  <span>
                    Cross-Geo ({transaction.fromGeo} → {transaction.toGeo})
                  </span>
                )}
              </div>
            </div>

            <div>
              <div className="mb-1 text-slate-400 text-sm">Status</div>
              <div className="flex items-center text-green-400">
                <CheckCircle2 className="mr-1 w-4 h-4" />
                <span>Confirmed</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
