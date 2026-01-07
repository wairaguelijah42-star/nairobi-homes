import path from 'path';

export const AIConfig = {
    model_path: process.env.GEMMA_MODEL_PATH || "local-models/gemma-2b-it.gguf", // Placeholder for when user downloads Gemma
    context_files: path.join(process.cwd(), 'system-knowledge'), // Points to the knowledge base
    max_tokens: 2048,
    temperature: 0.7,
};
