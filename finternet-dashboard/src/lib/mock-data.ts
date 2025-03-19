import type { TransactionV2, User } from "./types";

// Update the User interface to remove unit
const users: Record<string, User> = {
  a1: { vpa: "user1@finternet" },
  b1: { vpa: "user2@finternet" },
  c2: { vpa: "user3@finternet" },
  d3: { vpa: "user4@finternet" },
  e4: { vpa: "user5@finternet" },
  f5: { vpa: "user6@finternet" },
};

// Generate a random transaction hash
function generateTransactionHash(): string {
  return (
    "0x" +
    Array.from({ length: 64 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join("")
  );
}

// Generate a timestamp within the last hour
function generateTimestamp(): Date {
  const now = new Date();
  const randomMinutes = Math.floor(Math.random() * 60);
  return new Date(now.getTime() - randomMinutes * 60 * 1000);
}

// Update the generateMockTransactions function to include only USD, INR, and EUR
export function generateMockTransactions(
  filterType = "all",
  count = 20
): TransactionV2[] {
  const transactions: TransactionV2[] = [];
  const currencies = ["USD", "INR", "EUR"]; // Limited to these three currencies

  // Generate random transactions
  for (let i = 0; i < count; i++) {
    // Determine scenario based on probabilities or filter
    let scenario = Math.random();
    // let isInterchart = false;
    // const type: "payment" | "payroll" = "payment";

    // Select random currencies
    const senderCurrency =
      currencies[Math.floor(Math.random() * currencies.length)];
    // For most transactions, keep the same currency, but occasionally use different currencies
    const receiverCurrency =
      Math.random() > 0.2
        ? senderCurrency
        : currencies[Math.floor(Math.random() * currencies.length)];

    // Apply filter if specified
    if (filterType === "payment") {
      scenario = 0.3; // Force payment scenario
    } else if (filterType === "payroll") {
      scenario = 0.95; // Force payroll scenario
    } else if (filterType === "intershards") {
      scenario = 0.8; // Force intershard scenario
      // isInterchart = true;
    }

    if (scenario < 0.7) {
      // Scenario 1: Regular payment (70%)
      const fromUser = users.a1;
      const toUser = users.b1;

      transactions.push({
        hash: generateTransactionHash(),
        from: fromUser.vpa,
        to: toUser.vpa,
        // amount: generateAmount(10, 1000),
        timestamp: generateTimestamp(),
        type: "payment",
        isInterchart: "",
        senderCurrency,
        receiverCurrency,

        accessList: [],
        blockHash: "",
        blockNumber: "",
        chainId: "9013",
        gas: "",
        gasPrice: "",
        input: "",
        nonce: "",
        r: "",
        s: "",
        transactionIndex: "",
        v: "",
        value: "",
      });
    } else if (scenario < 0.9) {
      // Scenario 2: Intershard transactions (20%)
      const fromUser = users.a1;
      const toUser = users.c2;

      transactions.push({
        hash: generateTransactionHash(),
        from: fromUser.vpa,
        to: toUser.vpa,
        // amount: generateAmount(10, 1000),
        timestamp: generateTimestamp(),
        type: "payment",
        // isInterchart: true,
        senderCurrency,
        receiverCurrency,
        isInterchart: "",
        accessList: [],
        blockHash: "",
        blockNumber: "",
        chainId: "9013",
        gas: "",
        gasPrice: "",
        input: "",
        nonce: "",
        r: "",
        s: "",
        transactionIndex: "",
        v: "",
        value: "",
      });
    } else {
      // Scenario 3: Payroll transactions (10%)
      const fromUser = users.a1;
      const toUsers = [users.b1, users.c2, users.d3, users.e4, users.f5];
      const toUser = toUsers[Math.floor(Math.random() * toUsers.length)];

      transactions.push({
        hash: generateTransactionHash(),
        from: fromUser.vpa,
        to: toUser.vpa,
        // amount: generateAmount(500, 5000),
        timestamp: generateTimestamp(),
        type: "payroll",
        isInterchart: "",
        senderCurrency,
        receiverCurrency,
        accessList: [],
        blockHash: "",
        blockNumber: "",
        chainId: "9013",
        gas: "",
        gasPrice: "",
        input: "",
        nonce: "",
        r: "",
        s: "",
        transactionIndex: "",
        v: "",
        value: "",
      });
    }
  }

  // Sort by timestamp (newest first)
  return transactions.sort(
    (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
  );
}

// Add this function to generate mock users
export function generateMockUsers(count = 50) {
  const statuses = ["active", "pending", "suspended"];
  const roles = ["user", "merchant", "admin", "developer"];

  /* eslint-disable @typescript-eslint/no-unused-vars */
  return Array.from({ length: count }, (_, i) => {
    const firstName = [
      "John",
      "Jane",
      "Alex",
      "Sarah",
      "Michael",
      "Emma",
      "David",
      "Olivia",
    ][Math.floor(Math.random() * 8)];
    const lastName = [
      "Smith",
      "Johnson",
      "Williams",
      "Brown",
      "Jones",
      "Miller",
      "Davis",
      "Garcia",
    ][Math.floor(Math.random() * 8)];
    const name = `${firstName} ${lastName}`;
    const vpa = `${firstName.toLowerCase()}${lastName.toLowerCase()}${Math.floor(
      Math.random() * 100
    )}@finternet`;

    return {
      name,
      vpa,
      role: roles[Math.floor(Math.random() * roles.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      balance: Math.floor(Math.random() * 10000),
      created: `${Math.floor(Math.random() * 28) + 1}/${
        Math.floor(Math.random() * 12) + 1
      }/2023`,
      transactions: Math.floor(Math.random() * 500),
    };
  });
}
