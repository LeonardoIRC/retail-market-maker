import { NextResponse } from "next/server";
import { MOCK_TOKENS } from "@/lib/tokens";

export async function GET() {
  try {
    return NextResponse.json(MOCK_TOKENS);
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch tokens",
      },
      { status: 500 }
    );
  }
}
