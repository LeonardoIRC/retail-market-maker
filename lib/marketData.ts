export interface MarketData {
  pair: string;
  price: number;
  volume24h: number;
  tvl: number;
  priceChange24h: number;
}

export interface PricePoint {
  timestamp: number;
  price: number;
  volume: number;
}

export async function fetchMarketData(): Promise<MarketData[]> {
  try {
    const response = await fetch("/api/market-data");
    if (!response.ok) {
      throw new Error("Failed to fetch market data");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching market data:", error);
    return [];
  }
}

export async function fetchTokenPriceHistory(
  tokenId: string,
  days: number = 7
): Promise<PricePoint[]> {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  return Array.from({ length: days * 24 }, (_, i) => {
    const basePrice = 0.85;
    const variance = Math.sin(i / 12) * 0.05 + Math.random() * 0.02;
    return {
      timestamp: now - (days * 24 - i) * (dayMs / 24),
      price: basePrice + variance,
      volume: 100000 + Math.random() * 50000,
    };
  });
}

export async function fetchStrategyPerformance(
  strategyId: string,
  days: number = 30
): Promise<PricePoint[]> {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  return Array.from({ length: days }, (_, i) => {
    const basePnL = 100;
    const growth = i * 0.5;
    const variance = Math.sin(i / 5) * 2 + Math.random() * 1;
    return {
      timestamp: now - (days - i) * dayMs,
      price: basePnL + growth + variance,
      volume: 0,
    };
  });
}
