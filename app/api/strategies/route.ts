import { NextResponse } from "next/server";
import { MOCK_STRATEGIES } from "@/lib/tokens";

export async function GET() {
  try {
    return NextResponse.json(MOCK_STRATEGIES);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch strategies",
      },
      { status: 500 }
    );
  }
}
