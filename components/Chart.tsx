"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { formatCurrency } from "@/lib/utils";

interface ChartProps {
  data: Array<{ timestamp: number; price: number; volume?: number }>;
  dataKey?: string;
  height?: number;
  color?: string;
}

export function Chart({
  data,
  dataKey = "price",
  height = 300,
  color = "#0070FF",
}: ChartProps) {
  const formattedData = data.map((point) => ({
    time: new Date(point.timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    value: point[dataKey as keyof typeof point],
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={formattedData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2E3339" />
        <XAxis
          dataKey="time"
          stroke="#9E9E9E"
          fontSize={12}
          tickLine={false}
        />
        <YAxis
          stroke="#9E9E9E"
          fontSize={12}
          tickLine={false}
          tickFormatter={(value) => formatCurrency(value)}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#1E2329",
            border: "1px solid #2E3339",
            borderRadius: "8px",
          }}
          labelStyle={{ color: "#E0E0E0" }}
          itemStyle={{ color: color }}
          formatter={(value: number) => [formatCurrency(value), "Price"]}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
