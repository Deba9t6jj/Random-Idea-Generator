import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const moodDescriptions: Record<string, string> = {
  inspired: "enthusiastic and optimistic, with big-picture thinking",
  adventurous: "bold and unconventional, pushing boundaries",
  calm: "peaceful and introspective, focused on mindfulness",
  motivated: "action-oriented and ambitious, focused on achievement",
  playful: "fun and lighthearted, with creative experimentation",
  stressed: "soothing and escapist, offering relaxation or simplicity",
};

const ideaTypeDescriptions: Record<string, string> = {
  detailed: "specific and detailed with clear steps or elements",
  abstract: "conceptual and open-ended, leaving room for interpretation",
  actionable: "quick to start and easy to implement today",
};

const categoryDescriptions: Record<string, string> = {
  writing: "creative writing, storytelling, or content creation",
  business: "entrepreneurship, startups, or business ventures",
  creative: "art, design, photography, or creative projects",
  challenge: "creative challenges with specific goals or constraints",
  personal: "self-improvement, personal growth, or lifestyle changes",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { category, topic, skillLevel, mood, ideaType } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log(`Generating idea - Category: ${category}, Topic: ${topic}, Skill: ${skillLevel}, Mood: ${mood}, Type: ${ideaType}`);

    // Build a dynamic, context-aware prompt
    let contextParts: string[] = [];
    
    const categoryDesc = categoryDescriptions[category] || category;
    contextParts.push(`Generate a creative idea for ${categoryDesc}`);
    
    if (topic) {
      contextParts.push(`focused on the ${topic} niche`);
    }
    
    if (skillLevel) {
      contextParts.push(`suitable for someone at the ${skillLevel} level`);
    }
    
    if (mood && moodDescriptions[mood]) {
      contextParts.push(`The tone should be ${moodDescriptions[mood]}`);
    }
    
    if (ideaType && ideaTypeDescriptions[ideaType]) {
      contextParts.push(`The idea should be ${ideaTypeDescriptions[ideaType]}`);
    }

    const systemPrompt = `You are an incredibly creative idea generator that produces unique, inspiring, and actionable ideas. 

Rules:
- Be specific and creative - avoid generic or overused concepts
- Make it immediately engaging and exciting
- Keep the idea to 2-3 sentences maximum
- Do not use bullet points, lists, or numbered items
- Do not include any preamble like "Here's an idea:" - just give the idea directly
- Make it feel fresh and unexpected
- Consider current trends but add a unique twist`;

    const userPrompt = contextParts.join(". ") + ".";

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many requests. Please wait a moment and try again." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI usage limit reached. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: "Failed to generate idea" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const idea = data.choices?.[0]?.message?.content || "Unable to generate idea";
    
    console.log("Generated idea successfully");

    return new Response(
      JSON.stringify({ idea }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in generate-idea function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
