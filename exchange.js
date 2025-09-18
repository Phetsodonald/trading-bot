import WebSocket from "ws";
import { CONFIG } from "./config.js";

export function startPriceStream(onPrice) {
  const symbol = CONFIG.symbol.replace("/", "").toLowerCase();
  const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol}@trade`);

  ws.on("open", () => console.log(" Connected to Binance WebSocket"));

  ws.on("message", (msg) => {
    const trade = JSON.parse(msg);
    const price = parseFloat(trade.p);
    onPrice(price);
  });

  ws.on("error", (err) => console.error(" WebSocket error:", err.message));
  ws.on("close", () => console.log(" WebSocket closed"));
}
