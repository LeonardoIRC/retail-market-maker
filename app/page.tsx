import Link from "next/link";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/Button";
import { TrendingUp, Users, Wallet } from "lucide-react";

export default function HomePage() {
  return (
    <Layout>
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Retail Market Maker for{" "}
            <span className="text-primary">XRPL</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Boosting on-chain liquidity and trading volume through
            retail-powered strategies.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/app">
              <Button size="lg">Launch App</Button>
            </Link>
            <Link href="https://github.com">
              <Button size="lg" variant="outline">
                View Docs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join the market making revolution in three simple steps
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">1. Connect Wallet</h3>
            <p className="text-muted-foreground">
              Connect your XRPL wallet using Xaman or GemWallet to get started.
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">2. Explore Strategies</h3>
            <p className="text-muted-foreground">
              Browse active liquidity strategies and find the pairs that match
              your goals.
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">3. Join & Earn</h3>
            <p className="text-muted-foreground">
              Join a strategy with XRP or RLUSD and start earning rewards from
              trading activity.
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-12 text-center border border-primary/20">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Boost On-Chain Liquidity?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of retail participants driving volume and liquidity
            on XRPL Mainnet.
          </p>
          <Link href="/app">
            <Button size="lg">Get Started Now</Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
