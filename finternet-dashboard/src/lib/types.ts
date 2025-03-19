export interface Transaction {
  hash: string;
  from: string;
  to: string;
  amount: number;
  timestamp: Date;
  type: "payment" | "payroll";
  isInterchart: boolean;
  senderCurrency: string;
  receiverCurrency: string;
  chain: string;
  fromGeo: number;
  toGeo: number;
}

export interface TransactionV2 {
  hash: string;
  nonce: string;
  blockHash: string;
  blockNumber: string;
  transactionIndex: string;
  from: string;
  to: string;
  value: string;
  gasPrice: string;
  gas: string;
  input: string;
  r: string;
  s: string;
  v: string;
  chainId: string;
  /* eslint-disable @typescript-eslint/no-explicit-any */
  accessList: any[];
  type: string;

  // currently not present fields
  timestamp: Date;
  senderCurrency: string;
  receiverCurrency: string;
  isInterchart: string;
}

export interface User {
  vpa: string;
}
