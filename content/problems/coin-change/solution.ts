export function coinChange(coins: number[], amount: number): number {
  const dp = Array(amount + 1).fill(amount + 1);
  dp[0] = 0;
  for (let value = 1; value <= amount; value++) {
    for (const coin of coins) if (coin <= value) dp[value] = Math.min(dp[value], dp[value - coin] + 1);
  }
  return dp[amount] === amount + 1 ? -1 : dp[amount];
}
