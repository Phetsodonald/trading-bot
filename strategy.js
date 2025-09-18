import { CONFIG } from "./config.js";
import { getPortfolio, buy, sell } from "./portfolio.js";

export function evaluate(price){
    const {usdtBalance, btcBalance, lastBuyPrice} = getPortfolio();

    if(btcBalance.eq(0) && usdtBalance.gt(0)){
        return buy(price);
    }

    if(lastBuyPrice){
        const dropThreshold = lastBuyPrice.times(1 - CONFIG.buyDropPercentage / 100);
        const riseThreshold = lastBuyPrice.times(1 - CONFIG.sellRisePercentage / 100);

        if (price <= dropThreshold && usdtBalance.gt(0)) {
            return buy(price);
        }

        if (price >= riseThreshold && btcBalance.gt(0)) {
            return sell(price);
        }
    }

    return null;
}