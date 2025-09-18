import { startPriceStream } from "./exchange.js";
import { evaluate } from "./strategy.js";
import { getPortfolio } from "./portfolio.js";
import { logTrade } from "./logger.js";

console.log(" Bot started...");

startPriceStream((price) => {
  try {
    const result = evaluate(price);

    if (result) {
      const { usdtBalance, btcBalance } = getPortfolio();

      console.log(
        `${result.action} @ ${price.toFixed(2)} | BTC: ${btcBalance.toFixed(6)} | USDT: ${usdtBalance.toFixed(2)}`
      );

      
      logTrade({
        action: result.action,
        price: price.toFixed(2),
        btcBalance: btcBalance.toFixed(6),
        usdtBalance: usdtBalance.toFixed(2),
      });
    }
  } catch (err) {
    console.error(" Error:", err.message);
  }
});
