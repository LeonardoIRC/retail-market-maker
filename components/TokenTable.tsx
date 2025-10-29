"use client";

import Link from "next/link";
import { Token } from "@/lib/tokens";
import { formatCurrency, formatNumber, cn } from "@/lib/utils";
import { Button } from "@/components/Button";

interface TokenTableProps {
  tokens: Token[];
}

export function TokenTable({ tokens }: TokenTableProps) {
  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                #
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                Token
              </th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                Price
              </th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                24h %
              </th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                24h Volume
              </th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                TVL
              </th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                Participants
              </th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {tokens.map((token, index) => (
              <tr
                key={token.id}
                className="border-b border-border hover:bg-secondary/30 transition-colors"
              >
                <td className="p-4 text-sm text-muted-foreground">
                  {index + 1}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">
                        {token.symbol.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium">{token.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {token.symbol}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-right font-medium">
                  {formatCurrency(token.price)}
                </td>
                <td className="p-4 text-right">
                  <span
                    className={cn(
                      "font-medium",
                      token.priceChange24h >= 0 ? "text-success" : "text-error"
                    )}
                  >
                    {token.priceChange24h >= 0 ? "+" : ""}
                    {token.priceChange24h.toFixed(2)}%
                  </span>
                </td>
                <td className="p-4 text-right">
                  {formatCurrency(token.volume24h)}
                </td>
                <td className="p-4 text-right">
                  {formatCurrency(token.tvl)}
                </td>
                <td className="p-4 text-right text-muted-foreground">
                  {formatNumber(token.participants, 0)}
                </td>
                <td className="p-4 text-right">
                  <Link href={`/app/token/${token.slug}`}>
                    <Button size="sm" variant="ghost">
                      View
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
