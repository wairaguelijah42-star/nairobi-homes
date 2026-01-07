import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { AIConfig } from "@/lib/ai-config";

// Helper to read all system knowledge files
const getSystemContext = () => {
    try {
        const files = fs.readdirSync(AIConfig.context_files);
        let context = "";

        files.forEach((file) => {
            if (file.endsWith(".md")) {
                const content = fs.readFileSync(path.join(AIConfig.context_files, file), "utf-8");
                context += `\n--- START OF ${file} ---\n${content}\n--- END OF ${file} ---\n`;
            }
        });
        return context;
    } catch (error) {
        console.error("Error reading system knowledge:", error);
        return "Error: Could not load system knowledge.";
    }
};

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { prompt } = body;

        // 1. Load System Knowledge
        const systemContext = getSystemContext();

        // 2. Construct the full input for the AI (Placeholder for Gemma prompt format)
        const fullPrompt = `
      You are an intelligent assistant for the Nairobi Homes platform.
      Use the following system policies and rules to answer the user's question.
      
      SYSTEM KNOWLEDGE:
      ${systemContext}

      USER QUESTION:
      ${prompt}

      ANSWER:
    `;

        // 3. TODO: In the future, this is where we would load the Gemma model using 'AIConfig.model_path'
        // and run inference. For now, we return a dummy response that proves we read the context.

        // Simulating AI processing time
        await new Promise(resolve => setTimeout(resolve, 1000));

        const mockResponse = `[AI Placeholder] I have analyzed your request based on the system knowledge (Business Rules, Policies, Booking Flow, etc.). 
    
    Since I am currently in placeholder mode, I can confirm I have access to ${systemContext.length} characters of system context. 
    
    Once the Gemma model is loaded at '${AIConfig.model_path}', I will generate a specific answer.`;

        return NextResponse.json({
            response: mockResponse,
            debug: {
                context_length: systemContext.length,
                model_path: AIConfig.model_path
            }
        });

    } catch (error) {
        console.error("AI Endpoint Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
