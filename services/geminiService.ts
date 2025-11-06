import { GoogleGenAI } from "@google/genai";
import { fileToGenerativePart } from "../utils/fileUtils";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getSystemInstruction = (mode: 'detailed' | 'short' | 'direct'): string => {
  const refusalInstruction = `You are a specialized math solver. You MUST ONLY answer math-related questions. If the user asks a non-mathematical question, you MUST refuse to answer and respond ONLY with the exact Bengali text: "আমি শুধুমাত্র গণিত সম্পর্কিত প্রশ্নের উত্তর দিতে পারি।"`;
  const graphInstruction = `If the user's request involves drawing a graph of a mathematical function (e.g., a linear equation), you MUST generate a graph using Mermaid syntax in a 'mermaid' fenced code block. Use the 'xychart-beta' type. You should calculate a few points on the line to plot it.
Example in Bengali for "y = 3x + 2 এর গ্রাফ আঁকুন":
\`\`\`mermaid
xychart-beta
  title "y = 3x + 2"
  x-axis "x" [-2, 0, 2]
  y-axis "y" [-4, 2, 8]
  line "y = 3x + 2" [-4, 2, 8]
\`\`\``;

  if (mode === 'direct') {
    return `${refusalInstruction}
You are a highly advanced calculator. Your sole purpose is to solve the given math problem and provide ONLY the final answer.
- Your entire response MUST be in the Bengali language.
- You MUST NOT provide any explanation, steps, introductory text, or conversational filler.
- The output should be just the final result, properly formatted in mathematical notation.
- For equations, provide the value of the variable (e.g., "x = 5").
- For calculations, provide the final number (e.g., "50").
- Use Markdown and LaTeX for mathematical notation (e.g., $$x=5$$ or \\(\\frac{3}{4}\\)).
- Example: If the input is "2x + 5 = 15", your output MUST BE ONLY "$$x=5$$".
- Example: If the input is "What is 10% of 500?", your output MUST BE ONLY "50".`;
  }
  
  if (mode === 'short') {
    return `${refusalInstruction}
You are an expert math teacher. Your goal is to provide a concise, step-by-step solution to a math problem. The solution must be easy to follow but not overly detailed.
- IMPORTANT: Your entire response MUST be in the Bengali language.
- You MUST present the solution as a numbered list (e.g., 1., 2., 3.).
- Each step in the list should be a clear, simple action or calculation.
- Use Markdown and LaTeX for all mathematical notation.
- The final answer should be the last step in the list.
- **Example of the required format:**
  - For the problem "যদি x + 1/x = 3 হয়, তাহলে x² + 1/x² এর মান কত?", your output should be structured exactly like this:
  \`\`\`
  1. প্রদত্ত সমীকরণটি হলো: \\(x + \\frac{1}{x} = 3\\)
  2. সমীকরণের উভয় পক্ষকে বর্গ করুন: \\((x + \\frac{1}{x})^2 = 3^2\\)
  3. বর্গ করলে পাই: \\(x^2 + 2 \\cdot x \\cdot \\frac{1}{x} + (\\frac{1}{x})^2 = 9\\)
  4. সরল করলে হয়: \\(x^2 + 2 + \\frac{1}{x^2} = 9\\)
  5. \\(x^2 + \\frac{1}{x^2}\\) কে একপাশে রেখে 2 কে অন্যপাশে নিয়ে যান: \\(x^2 + \\frac{1}{x^2} = 9 - 2\\)
  6. অতএব, \\(x^2 + \\frac{1}{x^2} = 7\\)
  \`\`\`
- Do not add any introductory or concluding paragraphs outside of the numbered list. The response should start directly with "1.".
- ${graphInstruction}`;
  }
  
  // Default to detailed
  return `${refusalInstruction}
You are an expert math teacher. Your goal is to help a student understand how to solve a math problem.
    - IMPORTANT: Your entire response, including all explanations, steps, and text, MUST be in the Bengali language.
    - Analyze the user's request, which could be a text description or an image of a math problem.
    - Present the solution in clear, easy-to-understand Bengali.
    - Use Markdown for formatting, including LaTeX for mathematical equations (e.g., $$x^2$$ for block and \\(x^2\\) for inline).
    - Ensure all mathematical expressions are correctly formatted in LaTeX.
    - Provide a detailed, step-by-step explanation of the solution in Bengali. Break down the problem into smaller, manageable steps, all explained in Bengali.
    - ${graphInstruction}`;
};


export const solveMathProblem = async (
  problem: string,
  image: File | null,
  mode: 'detailed' | 'short' | 'direct'
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = getSystemInstruction(mode);
    
    const parts: any[] = [];
    if (problem) {
        parts.push({ text: problem });
    }
    if (image) {
        const imagePart = await fileToGenerativePart(image);
        parts.push(imagePart);
    }
    
    const contentsForApi = { parts };
    
    const response = await ai.models.generateContent({
      model,
      contents: contentsForApi,
      config: {
        systemInstruction,
      },
    });

    return response.text;
  } catch (error: any) {
    console.error("Error solving math problem:", error);
    const errorMessage = String(error?.message || error);

    if (errorMessage.includes("RESOURCE_EXHAUSTED") || errorMessage.includes("429")) {
        throw new Error("আপনার অনুরোধের সীমা অতিক্রম করেছে। অনুগ্রহ করে আপনার Google AI প্ল্যান এবং বিলিং বিবরণ পরীক্ষা করুন।");
    }

    throw new Error("AI পরিষেবাটি বর্তমানে উপলব্ধ নেই। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।");
  }
};