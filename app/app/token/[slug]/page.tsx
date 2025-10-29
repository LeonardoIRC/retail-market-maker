"use client";

import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getTokenBySlug, getStrategiesByTokenId } from "@/lib/tokens";
import { fetchTokenPriceHistory } from "@/lib/marketData";
import { KPICard } from "@/components/KPICard";
import { Chart } from "@/components/Chart";
import { StrategyCard } from "@/components/StrategyCard";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, DollarSign, Activity, Users } from "lucide-react";

interface TokenPageProps {
  params: Promise<{ slug: string }>;
}

export default function TokenPage({ params }: TokenPageProps) {
  const resolvedParams = use(params);
  const token = getTokenBySlug(resolvedParams.slug);
  const [priceHistory, setPriceHistory] = useState<any[]>([]);

  useEffect(() => {
    if (token) {
      fetchTokenPriceHistory(token.id).then(setPriceHistory);
    }
  }, [token]);

  if (!token) {
    notFound();
  }

  const strategies = getStrategiesByTokenId(token.id);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-2xl font-bold text-primary">
              {token.symbol.charAt(0)}
            </span>
          </div>
          <div>
            <h1 className="text-4xl font-bold">{token.name}</h1>
            <p className="text-muted-foreground">
              {token.symbol} • {token.issuer}
            </p>
          </div>
        </div>
        <div className="text-3xl font-bold">{formatCurrency(token.price)}</div>
        <div
          className={`text-lg ${
            token.priceChange24h >= 0 ? "text-success" : "text-error"
          }`}
        >
          {token.priceChange24h >= 0 ? "+" : ""}
          {token.priceChange24h.toFixed(2)}% (24h)
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard
          title="Market Cap"
          value={formatCurrency(token.marketCap || 0)}
          icon={<DollarSign className="w-4 h-4" />}
        />
        <KPICard
          title="24h Volume"
          value={formatCurrency(token.volume24h)}
          icon={<Activity className="w-4 h-4" />}
        />
        <KPICard
          title="Pool Liquidity"
          value={formatCurrency(token.tvl)}
          icon={<TrendingUp className="w-4 h-4" />}
        />
        <KPICard
          title="Participants"
          value={token.participants.toLocaleString()}
          icon={<Users className="w-4 h-4" />}
        />
      </div>

      <div className="bg-card border border-border rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Price Chart (7 days)</h2>
        <Chart data={priceHistory} height={400} />
      </div>

      {strategies.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Active Strategies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {strategies.map((strategy) => (
              <StrategyCard key={strategy.id} strategy={strategy} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
