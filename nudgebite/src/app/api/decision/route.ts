import { NextRequest, NextResponse } from "next/server";
import { updateStreak, userState } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { foodId, healthScore } = await req.json();

    // Determine if it was a good choice (healthScore > 50)
    const isGoodChoice = healthScore > 50;
    
    const updatedUser = updateStreak(isGoodChoice);

    // Track the history
    updatedUser.history.push({
      foodId,
      healthScore,
      timestamp: new Date().toISOString(),
      wasGoodChoice: isGoodChoice
    });

    return NextResponse.json({
      success: true,
      user: updatedUser,
      message: isGoodChoice ? "Great choice! Streak updated." : "Streak reset. Next time will be better!"
    });

  } catch (error) {
    return NextResponse.json({ error: "Failed to log decision" }, { status: 500 });
  }
}
