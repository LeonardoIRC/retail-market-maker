"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { Wallet } from "lucide-react";

export function WalletConnectButton() {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState("");

  const handleConnect = () => {
    setIsConnected(true);
    setAddress("rXXXXXXXXXXXXXXXXXXX");
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setAddress("");
  };

  if (isConnected) {
    return (
      <Button variant="outline" onClick={handleDisconnect}>
        {address.slice(0, 6)}...{address.slice(-4)}
      </Button>
    );
  }

  return (
    <Button onClick={handleConnect}>
      <Wallet className="w-4 h-4" />
      Connect Wallet
    </Button>
  );
}
