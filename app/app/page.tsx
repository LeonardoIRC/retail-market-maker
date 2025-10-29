"use client";

import { useState } from "react";
import { TokenTable } from "@/components/TokenTable";
import { MOCK_TOKENS } from "@/lib/tokens";
import { Search } from "lucide-react";

export default function AppPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"volume" | "tvl" | "price">("volume");

  const filteredTokens = MOCK_TOKENS.filter(
    (token) =>
      token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort((a, b) => {
    switch (sortBy) {
      case "volume":
        return b.volume24h - a.volume24h;
      case "tvl":
        return b.tvl - a.tvl;
      case "price":
        return b.price - a.price;
      default:
        return 0;
    }
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Market Overview</h1>
        <p className="text-muted-foreground">
          Explore tokens and liquidity strategies on XRPL Mainnet
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="text"
            placeholder="Search tokens..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-4 py-2 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="volume">Sort by Volume</option>
          <option value="tvl">Sort by TVL</option>
          <option value="price">Sort by Price</option>
        </select>
      </div>

      <TokenTable tokens={filteredTokens} />
    </div>
  );
}
