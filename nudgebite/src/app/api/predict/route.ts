import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { MOCK_FOODS, UserContext } from "@/lib/db";

// Initialize Gemini if key exists
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function POST(req: NextRequest) {
  try {
    const context: UserContext = await req.json();

    let recommendations: any[] = [];
    let riskMessage = "";
    
    const cravingLower = context.craving.toLowerCase();
    const dietType = context.dietType || "any";
    
    // ===== STEP 1: Filter by diet preference FIRST (core fix) =====
    let pool = MOCK_FOODS;
    if (dietType === "veg") {
      pool = MOCK_FOODS.filter(f => f.isVeg === true);
    } else if (dietType === "nonveg") {
      pool = MOCK_FOODS.filter(f => f.isVeg === false);
    }
    // "any" → no filtering
    
    // ===== STEP 2: Calculate risk =====
    let riskLevel = "low";
    if (context.time.includes("Late") || context.time.includes("11") || context.hunger === "High") {
      riskLevel = "high";
      riskMessage = "Late night cravings and high hunger increase your risk of a poor food choice. Let's make a smart swap!";
    } else if (context.hunger === "Medium") {
      riskLevel = "medium";
      riskMessage = "Moderate hunger — a good time to pick something balanced and satisfying.";
    } else {
      riskMessage = "You're in a great spot to make a smart food decision. Let's find something perfect!";
    }

    // ===== STEP 3: Score and sort candidates =====
    // Only recommend foods with healthScore > 40
    let candidates = pool.filter(f => f.healthScore > 40);
    
    // Boost foods that match craving tags
    const scored = candidates.map(f => {
      let boost = 0;
      const tags = f.tags.map(t => t.toLowerCase());
      if (cravingLower.includes("salty") && tags.includes("salty")) boost += 5;
      if (cravingLower.includes("greasy") && tags.includes("salty")) boost += 3;
      if (cravingLower.includes("sweet") && tags.includes("sweet")) boost += 5;
      if (cravingLower.includes("fresh") && tags.includes("fresh")) boost += 5;
      if (cravingLower.includes("light") && tags.includes("light")) boost += 5;
      if (cravingLower.includes("heavy") && tags.includes("heavy")) boost += 3;
      if (cravingLower.includes("heavy") && tags.includes("filling")) boost += 3;
      if (cravingLower.includes("spicy") && tags.includes("spicy")) boost += 5;
      // Budget matching
      if (context.budget === "Low" && f.priceRange === "$") boost += 4;
      if (context.budget === "High" && f.priceRange === "$$$") boost += 2;
      return { ...f, effectiveScore: f.healthScore + boost };
    });
    
    scored.sort((a, b) => b.effectiveScore - a.effectiveScore);
    const top3 = scored.slice(0, 3);
    
    // Also find the likely "bad" choice the user would have made (lowest healthScore in pool)
    const worstChoice = pool.sort((a, b) => a.healthScore - b.healthScore)[0];

    // ===== STEP 4: Generate explanations =====
    const dietLabel = dietType === "veg" ? "vegetarian" : dietType === "nonveg" ? "non-vegetarian" : "any diet";
    
    if (ai && top3.length > 0) {
      const prompt = `You are NudgeBite, a friendly Food Decision Coach AI.

Context:
- Time: ${context.time}
- Location: ${context.location}
- Hunger level: ${context.hunger}
- Budget: ${context.budget}
- Craving: ${context.craving}
- Diet preference: ${dietLabel}
- Risk level: ${riskLevel}
- Likely unhealthy temptation: ${worstChoice?.name} (${worstChoice?.calories} cal, health score: ${worstChoice?.healthScore}/100)

Recommended healthy swaps (${dietLabel} only):
${top3.map((c, i) => `${i + 1}. ${c.name} — ${c.calories} cal, health score: ${c.healthScore}/100, tags: ${c.tags.join(", ")}, price: ${c.priceRange}`).join("\n")}

For each of the 3 swaps, write a short, warm, 2-sentence explanation of WHY it's a great realistic alternative to "${worstChoice?.name}" for this specific context. Mention the diet preference (${dietLabel}) naturally. Be encouraging, not preachy.

Return JSON in this exact format:
{
  "options": [
    { "foodName": "...", "explanation": "..." },
    { "foodName": "...", "explanation": "..." },
    { "foodName": "...", "explanation": "..." }
  ]
}`;

      try {
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });
        
        const content = response.text || "";
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          recommendations = top3.map(c => {
            const aiData = parsed.options.find((o: any) =>
              o.foodName.includes(c.name) || c.name.includes(o.foodName)
            );
            return {
              ...c,
              explanation: aiData?.explanation || `A smart ${dietLabel} swap that satisfies your ${context.craving} craving while keeping you on track.`
            };
          });
        }
      } catch (e) {
        console.error("Gemini AI failed, using fallback.", e);
      }
    }
    
    // ===== STEP 5: Fallback explanations =====
    if (recommendations.length === 0) {
      recommendations = top3.map(c => ({
        ...c,
        explanation: `This ${c.isVeg ? "vegetarian" : "non-vegetarian"} option is a great swap for your ${context.craving} craving! At just ${c.calories} calories with a health score of ${c.healthScore}/100, it fits your ${context.budget} budget and keeps your streak alive — way better than reaching for ${worstChoice?.name || "junk food"}.`
      }));
    }

    return NextResponse.json({ riskLevel, riskMessage, recommendations, dietType });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to process prediction" }, { status: 500 });
  }
}
