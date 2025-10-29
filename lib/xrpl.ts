import { Client } from "xrpl";

export const XRPL_MAINNET_SERVERS = [
  "wss://xrplcluster.com",
  "wss://s1.ripple.com",
  "wss://s2.ripple.com",
];

let client: Client | null = null;

export async function getXRPLClient(): Promise<Client> {
  if (client && client.isConnected()) {
    return client;
  }

  client = new Client(XRPL_MAINNET_SERVERS[0]);
  await client.connect();
  return client;
}

export async function disconnectXRPLClient(): Promise<void> {
  if (client && client.isConnected()) {
    await client.disconnect();
  }
}

export async function checkXRPLHealth(): Promise<boolean> {
  try {
    const xrplClient = await getXRPLClient();
    return xrplClient.isConnected();
  } catch (error) {
    console.error("XRPL health check failed:", error);
    return false;
  }
}
