import Link from "next/link";
import { Strategy } from "@/lib/tokens";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Card";
import { Button } from "@/components/Button";

interface StrategyCardProps {
  strategy: Strategy;
}

export function StrategyCard({ strategy }: StrategyCardProps) {
  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            {strategy.tokenASymbol}/{strategy.tokenBSymbol}
          </CardTitle>
          {strategy.apr && (
            <div className="text-success font-bold text-lg">
              {strategy.apr.toFixed(1)}% APR
            </div>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          {strategy.description}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-muted-foreground">TVL</div>
            <div className="text-lg font-bold">
              {formatCurrency(strategy.tvl)}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">24h Volume</div>
            <div className="text-lg font-bold">
              {formatCurrency(strategy.volume24h)}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Participants</div>
            <div className="text-lg font-bold">
              {formatNumber(strategy.participants, 0)}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Trades</div>
            <div className="text-lg font-bold">
              {formatNumber(strategy.tradesExecuted, 0)}
            </div>
          </div>
        </div>
        <Link href={`/app/strategy/${strategy.id}`}>
          <Button className="w-full">View Strategy</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
