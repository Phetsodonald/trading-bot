import fs from "fs";

const LOG_FILE = "trades.csv";

function analyzeTrades() {
  if (!fs.existsSync(LOG_FILE)) {
    console.log(" No trades.csv file found. Run the bot first.");
    return;
  }

  const rows = fs.readFileSync(LOG_FILE, "utf8").trim().split("\n").slice(1); // skip header
  if (rows.length === 0) {
    console.log(" No trades logged yet.");
    return;
  }

  let lastBuyPrice = null;
  let totalProfit = 0;
  let trades = 0;

  rows.forEach((row) => {
    const [timestamp, action, price, btcBalance, usdtBalance] = row.split(",");

    if (action === "BUY") {
      lastBuyPrice = parseFloat(price);
    } else if (action === "SELL" && lastBuyPrice) {
      const sellPrice = parseFloat(price);
      const profit = ((sellPrice - lastBuyPrice) / lastBuyPrice) * 100;
      totalProfit += profit;
      trades++;
      lastBuyPrice = null;
    }
  });

  console.log("Trading Report:");
  console.log(`Total trades completed: ${trades}`);
  console.log(`Cumulative profit: ${totalProfit.toFixed(2)}%`);

  if (trades > 0) {
    console.log(`Average profit per trade: ${(totalProfit / trades).toFixed(2)}%`);
  }
}

analyzeTrades();
