import fs from "fs";

const LOG_FILE = "trades.csv";


if (!fs.existsSync(LOG_FILE)) {
  fs.writeFileSync(LOG_FILE, "timestamp,action,price,btc_balance,usdt_balance\n");
}

export function logTrade({ action, price, btcBalance, usdtBalance }) {
  const row = `${new Date().toISOString()},${action},${price},${btcBalance},${usdtBalance}\n`;
  fs.appendFileSync(LOG_FILE, row);
}
