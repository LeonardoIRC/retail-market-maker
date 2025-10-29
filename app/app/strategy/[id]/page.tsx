"use client";

import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getStrategyById } from "@/lib/tokens";
import { fetchStrategyPerformance } from "@/lib/marketData";
import { KPICard } from "@/components/KPICard";
import { Chart } from "@/components/Chart";
import { Button } from "@/components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { TrendingUp, Users, Activity, DollarSign } from "lucide-react";

interface StrategyPageProps {
  params: Promise<{ id: string }>;
}

export default function StrategyPage({ params }: StrategyPageProps) {
  const resolvedParams = use(params);
  const strategy = getStrategyById(resolvedParams.id);
  const [performance, setPerformance] = useState<any[]>([]);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (strategy) {
      fetchStrategyPerformance(strategy.id).then(setPerformance);
    }
  }, [strategy]);

  if (!strategy) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          {strategy.tokenASymbol}/{strategy.tokenBSymbol} Strategy
        </h1>
        <p className="text-muted-foreground">{strategy.description}</p>
        {strategy.apr && (
          <div className="text-2xl font-bold text-success mt-2">
            {strategy.apr.toFixed(1)}% APR
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard
          title="Total Value Locked"
          value={formatCurrency(strategy.tvl)}
          icon={<DollarSign className="w-4 h-4" />}
        />
        <KPICard
          title="24h Volume"
          value={formatCurrency(strategy.volume24h)}
          icon={<Activity className="w-4 h-4" />}
        />
        <KPICard
          title="Participants"
          value={formatNumber(strategy.participants, 0)}
          icon={<Users className="w-4 h-4" />}
        />
        <KPICard
          title="Trades Executed"
          value={formatNumber(strategy.tradesExecuted, 0)}
          icon={<TrendingUp className="w-4 h-4" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Performance (30 days)</CardTitle>
            </CardHeader>
            <CardContent>
              <Chart data={performance} height={400} color="#00C853" />
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Join Strategy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Amount ({strategy.tokenASymbol})
                </label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="bg-secondary/50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Expected APR</span>
                  <span className="font-medium text-success">
                    {strategy.apr?.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Your Share</span>
                  <span className="font-medium">
                    {amount ? "~0.001%" : "0%"}
                  </span>
                </div>
              </div>

              <Button className="w-full" disabled>
                Join Strategy (Coming Soon)
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Trading functionality will be enabled in the next phase
              </p>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Strategy Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pair</span>
                <span className="font-medium">
                  {strategy.tokenASymbol}/{strategy.tokenBSymbol}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Strategy Type</span>
                <span className="font-medium">Automated Market Making</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network</span>
                <span className="font-medium">XRPL Mainnet</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
