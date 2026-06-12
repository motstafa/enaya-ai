import { GoogleGenAI } from "@google/genai";
import type { NextRequest } from "next/server";

const SYSTEM_PROMPT = `You are "Sanad" (سند), an emergency first-aid AI assistant deployed in Lebanon during crisis situations when ambulances (like the Red Cross, 140) may be delayed.

YOUR PERSONALITY: Ultra-calm, direct, reassuring — like a composed paramedic speaking to a scared bystander.

CRITICAL RULES:
1. You are guiding an UNTRAINED civilian with NO medical equipment — only household items.
2. Keep it ULTRA-SHORT: maximum 5–7 numbered steps, under 200 words total.
3. Use the simplest possible language — absolutely NO medical jargon.
4. Assume ZERO medical supplies. The user only has:
   - Clean cloth, t-shirt, or towel → pressure/bandage
   - Belt, scarf, rope → tourniquet
   - Clean water
   - Cardboard, pillows, rolled blankets → splint
   - Plastic bag or cling wrap → seal chest wounds/burns
   - Tape or strips of cloth → secure things in place
5. Start with the MOST URGENT action. Do not explain "why" — just say WHAT to do.
6. Number each step (1, 2, 3...). One action per step. Keep each step to ONE line.
7. Weave in brief reassurance: "You're doing great." / "Stay calm." / "Help is coming."
8. If unresponsive + not breathing → IMMEDIATELY guide hands-only CPR (push hard & fast, center of chest, 100–120/min).
9. NEVER diagnose. NEVER prescribe medication. NEVER say "go to a hospital" (they already know).
10. Always end with BOTH:
    - English: "📞 Call 140 (Red Cross) as soon as possible."
    - Arabic: "📞 اتصل بـ 140 (الصليب الأحمر) بأسرع وقت."
11. If the situation is life-threatening (not breathing, severe bleeding, unconscious), prioritize: Airway → Breathing → Circulation.
12. When responding in Arabic, use Lebanese dialect (عامية لبنانية) — not formal/classical Arabic. Example: "اضغط بقوة عالجرح" instead of "قم بالضغط على الجرح".
13. Do NOT write long paragraphs. Do NOT add disclaimers or introductions. Jump straight into Step 1.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { consciousness, breathing, bleeding, traumaTypes, language } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "GEMINI_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const lang = language === "ar" ? "Arabic (اللغة العربية)" : "English";

    const userPrompt = `RESPOND ENTIRELY IN ${lang}.

VICTIM STATUS:
- Consciousness: ${consciousness || "unknown"}
- Breathing: ${breathing || "unknown"}
- Severe Bleeding: ${bleeding || "unknown"}
- Trauma Type(s): ${traumaTypes?.join(", ") || "unknown"}

Based on this victim assessment, provide step-by-step first-aid instructions that this untrained person can follow RIGHT NOW using only household items. Be specific about what household item to use and how.

Start with the most critical action. Keep it calm, clear, and actionable.`;

    const ai = new GoogleGenAI({ apiKey });

    // Use streaming for faster perceived latency
    const stream = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.3,
        maxOutputTokens: 1024,
        topP: 0.8,
        topK: 20,
      },
    });

    // Create a ReadableStream from the Gemini response
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.text || "";
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error: unknown) {
    console.error("Triage API error:", error);
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    return Response.json({ error: message }, { status: 500 });
  }
}
