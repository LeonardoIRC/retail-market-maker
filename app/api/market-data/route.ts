import { NextResponse } from "next/server";

export async function GET() {
  try {
    const mockMarketData = [
      {
        pair: "XRP/RLUSD",
        price: 2.45,
        volume24h: 125000000,
        tvl: 450000000,
        priceChange24h: 3.2,
      },
      {
        pair: "XRP/CORE",
        price: 2.88,
        volume24h: 5000000,
        tvl: 12000000,
        priceChange24h: -1.5,
      },
      {
        pair: "RLUSD/CORE",
        price: 1.18,
        volume24h: 7000000,
        tvl: 15000000,
        priceChange24h: 0.8,
      },
      {
        pair: "XRP/SOLO",
        price: 5.83,
        volume24h: 15000000,
        tvl: 28000000,
        priceChange24h: 4.2,
      },
      {
        pair: "RLUSD/SOLO",
        price: 2.38,
        volume24h: 13000000,
        tvl: 22000000,
        priceChange24h: 2.1,
      },
    ];

    return NextResponse.json(mockMarketData);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch market data",
      },
      { status: 500 }
    );
  }
}
