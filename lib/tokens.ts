export interface Token {
  id: string;
  name: string;
  symbol: string;
  slug: string;
  issuer: string;
  currency: string;
  logo?: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  tvl: number;
  participants: number;
  marketCap?: number;
  fdv?: number;
}

export interface Strategy {
  id: string;
  tokenId: string;
  tokenASymbol: string;
  tokenBSymbol: string;
  tvl: number;
  participants: number;
  tradesExecuted: number;
  volume24h: number;
  apr?: number;
  description: string;
}

export const MOCK_TOKENS: Token[] = [
  {
    id: "1",
    name: "XRP",
    symbol: "XRP",
    slug: "xrp",
    issuer: "Native",
    currency: "XRP",
    price: 2.45,
    priceChange24h: 3.2,
    volume24h: 125000000,
    tvl: 450000000,
    participants: 12450,
    marketCap: 125000000000,
    fdv: 125000000000,
  },
  {
    id: "2",
    name: "Ripple USD",
    symbol: "RLUSD",
    slug: "rlusd",
    issuer: "rLipple...",
    currency: "RLUSD",
    price: 1.0,
    priceChange24h: 0.1,
    volume24h: 45000000,
    tvl: 180000000,
    participants: 5670,
    marketCap: 180000000,
    fdv: 500000000,
  },
  {
    id: "3",
    name: "Coreum",
    symbol: "CORE",
    slug: "core",
    issuer: "rCore...",
    currency: "CORE",
    price: 0.85,
    priceChange24h: -2.4,
    volume24h: 3500000,
    tvl: 12000000,
    participants: 890,
    marketCap: 85000000,
    fdv: 850000000,
  },
  {
    id: "4",
    name: "Sologenic",
    symbol: "SOLO",
    slug: "solo",
    issuer: "rSolo...",
    currency: "SOLO",
    price: 0.42,
    priceChange24h: 5.8,
    volume24h: 8900000,
    tvl: 28000000,
    participants: 1450,
    marketCap: 168000000,
    fdv: 420000000,
  },
];

export const MOCK_STRATEGIES: Strategy[] = [
  {
    id: "1",
    tokenId: "3",
    tokenASymbol: "XRP",
    tokenBSymbol: "CORE",
    tvl: 5000000,
    participants: 340,
    tradesExecuted: 12450,
    volume24h: 1200000,
    apr: 12.5,
    description: "Automated market making between XRP and CORE",
  },
  {
    id: "2",
    tokenId: "3",
    tokenASymbol: "RLUSD",
    tokenBSymbol: "CORE",
    tvl: 7000000,
    participants: 550,
    tradesExecuted: 18900,
    volume24h: 2300000,
    apr: 15.2,
    description: "RLUSD/CORE liquidity pool strategy",
  },
  {
    id: "3",
    tokenId: "4",
    tokenASymbol: "XRP",
    tokenBSymbol: "SOLO",
    tvl: 15000000,
    participants: 890,
    tradesExecuted: 28500,
    volume24h: 4500000,
    apr: 18.7,
    description: "High-volume XRP/SOLO pair trading",
  },
  {
    id: "4",
    tokenId: "4",
    tokenASymbol: "RLUSD",
    tokenBSymbol: "SOLO",
    tvl: 13000000,
    participants: 560,
    tradesExecuted: 21000,
    volume24h: 4400000,
    apr: 16.3,
    description: "Stable RLUSD/SOLO market making",
  },
];

export function getTokenBySlug(slug: string): Token | undefined {
  return MOCK_TOKENS.find((token) => token.slug === slug);
}

export function getStrategiesByTokenId(tokenId: string): Strategy[] {
  return MOCK_STRATEGIES.filter((strategy) => strategy.tokenId === tokenId);
}

export function getStrategyById(id: string): Strategy | undefined {
  return MOCK_STRATEGIES.find((strategy) => strategy.id === id);
}
