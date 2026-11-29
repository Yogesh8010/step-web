import { NextRequest, NextResponse } from "next/server";
import { generateSmartJd } from "@/lib/generateSmartJd";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("title") || "";
  const tags = searchParams.get("tags") || "";
  const salary = searchParams.get("salary") || "";
  const location = searchParams.get("location") || "";
  const type = searchParams.get("type") || "";

  const parsedTags = tags ? tags.split(",").map(t => t.trim()).filter(Boolean) : [];

  // Deterministic high-quality smart fallback
  const fallback = generateSmartJd({
    title,
    tags: parsedTags,
    salary,
    location,
    type,
  });

  const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

  if (!GEMINI_API_KEY) {
    return NextResponse.json({
      generated: true,
      description: fallback.description,
      responsibilities: fallback.responsibilities,
      source: "smart_template",
    });
  }

  const prompt = `You are writing a professional job description and key responsibilities for a recruitment platform called Step-Up Career in India.

Job Details:
- Title: ${title}
- Skills/Tags: ${tags}
- Salary: ${salary}
- Location: ${location}
- Employment Type: ${type}

Instructions:
1. Write a clear, engaging 3-sentence summary paragraph describing the role, mentioning skills (${tags}) naturally.
2. Provide exactly 4 specific, actionable key responsibilities tailored directly to this role and the specified skills/tags.
3. Respond ONLY with valid JSON in this exact structure without markdown backticks:
{"description": "...", "responsibilities": ["...", "...", "...", "..."]}`;

  // Models to try in order of preference
  const models = ["gemini-1.5-flash", "gemini-2.0-flash", "gemini-2.5-flash", "gemini-1.5-pro"];

  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": GEMINI_API_KEY,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 400,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
        
        // Strip markdown code fences if Gemini added them
        const cleanedText = rawText.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/\s*```$/, "").trim();
        
        try {
          const parsed = JSON.parse(cleanedText);
          if (parsed.description && Array.isArray(parsed.responsibilities) && parsed.responsibilities.length > 0) {
            return NextResponse.json({
              generated: true,
              description: parsed.description,
              responsibilities: parsed.responsibilities,
              source: "ai",
            });
          }
          if (parsed.description) {
            return NextResponse.json({
              generated: true,
              description: parsed.description,
              responsibilities: fallback.responsibilities,
              source: "ai_hybrid",
            });
          }
        } catch {
          // If not valid JSON, use text as description with smart responsibilities
          if (cleanedText && cleanedText.length > 20) {
            return NextResponse.json({
              generated: true,
              description: cleanedText,
              responsibilities: fallback.responsibilities,
              source: "ai_text",
            });
          }
        }
      }
    } catch (err) {
      console.warn(`Gemini model ${model} failed, trying next...`, err);
    }
  }

  // If all AI models fail (e.g. rate limit, 503, network error), return smart template seamlessly
  return NextResponse.json({
    generated: true,
    description: fallback.description,
    responsibilities: fallback.responsibilities,
    source: "smart_template",
  });
}
