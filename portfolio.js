import Decimal  from "decimal.js";
import { CONFIG } from "./config.js";


let usdtBalance = new Decimal (CONFIG.startingUSDT);
let btcBalance = new Decimal (0);
let lastBuyPrice= null;


export function getPortfolio(){
    return{
        usdtBalance,
        btcBalance,
        lastBuyPrice
    };
}


export function buy(price){
    if(usdtBalance.lte(0)) return null;

    const btcBought = usdtBalance.div(price);
    btcBalance = btcBalance.plus(btcBought);
    lastBuyPrice = new Decimal(price);
    usdtBalance = new Decimal(0);

    return {action: "BUY", price, btcBought: btcBought.toNumber()};
}



export function sell(price) {
  if (btcBalance.lte(0)) return null;

  const usdtSold = btcBalance.times(price);
  usdtBalance = usdtBalance.plus(usdtSold);
  btcBalance = new Decimal(0);
  lastBuyPrice = new Decimal(price);

  return { action: "SELL", price, usdtSold: usdtSold.toNumber() };
}