// Core analytics engine
// Accepts trades and returns performance metrics

function calculateAnalytics(trades) {
  const totalTrades = trades.length;
  if (totalTrades === 0) return null;

  let wins = 0;
  let losses = 0;
  let grossProfit = 0;
  let grossLoss = 0;
  let totalPnL = 0;

  const pairStats = {};
  const strategyStats = {};

  trades.forEach((t) => {
    totalPnL += t.profit;

    if (t.profit > 0) {
      wins++;
      grossProfit += t.profit;
    } else {
      losses++;
      grossLoss += Math.abs(t.profit);
    }

    // Pair stats
    pairStats[t.pair] = (pairStats[t.pair] || 0) + t.profit;

    // Strategy stats
    if (t.strategyTag) {
      strategyStats[t.strategyTag] =
        (strategyStats[t.strategyTag] || 0) + t.profit;
    }
  });

  return {
    totalTrades,
    winRate: ((wins / totalTrades) * 100).toFixed(2),
    totalPnL: totalPnL.toFixed(2),
    avgPnL: (totalPnL / totalTrades).toFixed(2),
    profitFactor: grossLoss === 0 ? '∞' : (grossProfit / grossLoss).toFixed(2),
    bestPair: Object.entries(pairStats).sort((a, b) => b[1] - a[1])[0],
    worstPair: Object.entries(pairStats).sort((a, b) => a[1] - b[1])[0],
    bestStrategy: Object.entries(strategyStats).sort((a, b) => b[1] - a[1])[0],
  };
}

module.exports = { calculateAnalytics };
