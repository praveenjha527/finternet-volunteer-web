/* eslint-disable  @typescript-eslint/no-explicit-any */
import axios from "axios";

// Set up a base URL for convenience.
// const BASE_URL = "http://34.48.23.164:8200";
const BASE_URL = "http://157.245.110.180:9090";

export const chainBaseUrl = {
  CHAIN_ONE: {
    url: "http://157.245.110.180:9090",
    id: 9890,
  },
  CHAIN_TWO: {
    url: "http://157.245.110.180:9090",
    id: 9890,
  },
  CHAIN_THREE: {
    url: "http://157.245.110.180:9090",
    id: 9890,
  },
  CHAIN_FOUR: {
    url: "http://157.245.110.180:9090",
    id: 9890,
  },
  CHAIN_FIVE: {
    url: "http://157.245.110.180:9090",
    id: 9890,
  },
};

// 1. Get current TPS
export const getCurrentTPS = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/metrics/current_tps`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
export const getCurrentTPSByChainId = async (
  chainId: number,
  url: string
): Promise<any> => {
  try {
    const response = await axios.get(`${url}/metrics/current_tps`, {
      params: { chain_id: chainId },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 2. Get transaction volume
export const getTransactionVolume = async (): Promise<any> => {
  try {
    const response = await axios.get(`${BASE_URL}/metrics/transaction_volume`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 3. Get successful transfers
export const getSuccessfulTransfers = async (): Promise<any> => {
  try {
    const response = await axios.get(
      `${BASE_URL}/metrics/successful_transfers`
    );
    return response.data;
  } catch (error) {
    console.log({ message: (error as any).message, error });
    throw error;
  }
};

// 4. Get live TPS with stride=10
export const getLiveTPS = async (Stride: number): Promise<any> => {
  try {
    const response = await axios.get(`${BASE_URL}/metrics/live_tps`, {
      params: { stride: Stride },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 5. Get latest transactions with chain_id=9012
export const getLatestTransactions = async (): Promise<any> => {
  try {
    const response = await axios.get(`${BASE_URL}/transactions`, {
      params: { all: true, chain_id: 9890 },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// 6. Get transaction by tx_hash with chain_id=9012
export const getTransactionByHash = async (txHash: string): Promise<any> => {
  try {
    const response = await axios.get(`${BASE_URL}/transactions`, {
      params: { tx_hash: txHash, chain_id: 9890 },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// eslint-disable @typescript-eslint/no-explicit-any
export const getTotalTransfers = async (): Promise<any> => {
  try {
    const response = await axios.get(`${BASE_URL}/metrics/total_transfers`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
