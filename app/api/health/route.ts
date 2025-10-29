import { NextResponse } from "next/server";
import { checkXRPLHealth } from "@/lib/xrpl";

export async function GET() {
  try {
    const isHealthy = await checkXRPLHealth();

    return NextResponse.json({
      status: isHealthy ? "connected" : "disconnected",
      timestamp: Date.now(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Failed to check XRPL health",
      },
      { status: 500 }
    );
  }
}
