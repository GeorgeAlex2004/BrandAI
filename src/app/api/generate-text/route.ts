import { GoogleGenerativeAI } from "@google/generative-ai";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const DEFAULT_BRAND_ID = "00000000-0000-0000-0000-000000000000";

export async function POST(req: Request) {
    try {
        let body: any = null;
        try {
            body = await req.json();
        } catch {
            return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        const prompt = typeof body?.prompt === "string" ? body.prompt : "";
        if (!prompt.trim()) {
            return new Response(JSON.stringify({ error: "Missing prompt" }), {
                status: 400,
                headers: { "Content-Type": "application/json" },
            });
        }

        const { data, error: dbError } = await supabase
            .from("brand_profiles")
            .select("voice_and_tone, brand_name")
            .eq("id", DEFAULT_BRAND_ID)
            .maybeSingle();

        if (dbError) {
            return new Response(JSON.stringify({ error: dbError.message }), {
                status: 500,
                headers: { "Content-Type": "application/json" },
            });
        }

        const voice = data?.voice_and_tone ?? "clear, friendly, and concise";
        const brandName = data?.brand_name ?? "Unknown Brand";
        const systemInstruction = `You are a brand marketing assistant. You MUST write in the following voice and tone: ${voice}`;

        const apiKey = process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
        if (!apiKey) {
            return new Response(
                JSON.stringify({ error: "Google API key missing. Set GOOGLE_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY." }),
                { status: 500, headers: { "Content-Type": "application/json" } }
            );
        }

        // Use Google Generative AI SDK directly
        const genAI = new GoogleGenerativeAI(apiKey);
        
        // Try to list available models via REST API
        let modelName = "gemini-pro";
        try {
            const modelsResponse = await fetch(
                `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`,
                { headers: { "Content-Type": "application/json" } }
            );
            if (modelsResponse.ok) {
                const modelsData = await modelsResponse.json();
                const availableModel = modelsData.models?.find(
                    (m: any) => m.supportedGenerationMethods?.includes("generateContent") && 
                                m.name?.includes("gemini")
                );
                if (availableModel?.name) {
                    modelName = availableModel.name.replace("models/", "");
                }
            }
        } catch {
            // Fall back to default model name
        }
        
        const model = genAI.getGenerativeModel({ 
            model: modelName,
            systemInstruction: systemInstruction
        });

        let result;
        try {
            result = await model.generateContent(prompt);
        } catch (e: any) {
            const msg = e?.message || "";
            const isRateLimit = msg.includes("429") || msg.toLowerCase().includes("quota") || msg.toLowerCase().includes("rate limit");
            const fallbackKey = process.env.GOOGLE_API_KEY_FALLBACK || process.env.GOOGLE_GENERATIVE_AI_API_KEY_FALLBACK;
            if (isRateLimit && fallbackKey) {
                const genAIFallback = new GoogleGenerativeAI(fallbackKey);
                const modelFallback = genAIFallback.getGenerativeModel({
                    model: modelName,
                    systemInstruction: systemInstruction,
                });
                result = await modelFallback.generateContent(prompt);
            } else {
                throw e;
            }
        }
        const response = await result.response;
        const text = response.text();

        // Save to chat history
        try {
            await supabase
                .from("chat_history")
                .insert({
                    brand_name: brandName,
                    query: prompt,
                    response: text,
                    brand_profile_id: DEFAULT_BRAND_ID,
                });
        } catch (historyError) {
            // Don't fail the request if history save fails
            console.error("Failed to save chat history:", historyError);
        }

        return new Response(JSON.stringify({ text }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (err: any) {
        let message = err?.message ?? "Internal error";
        let status = 500;
        
        // Handle rate limit errors specifically
        if (message.includes("429") || message.includes("quota") || message.includes("rate limit")) {
            message = "Rate limit exceeded. Please wait a moment and try again, or check your Google AI API quota at https://ai.dev/usage";
            status = 429;
        }
        
        return new Response(JSON.stringify({ error: message }), {
            status,
            headers: { "Content-Type": "application/json" },
        });
    }
}


