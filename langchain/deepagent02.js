import "dotenv/config";
import * as z from "zod";
import { TavilySearch } from "@langchain/tavily";
import { tool } from "langchain";
import { createDeepAgent } from "deepagents";

function loadKeys() {
  const deepseek =
    process.env.DEEPSEEK_API_KEY || process.env.DEEP_SEEK_API_KEY;
  const tavily = process.env.TAVILY_API_KEY;

  if (!deepseek || !/^sk-/.test(deepseek)) {
    throw new Error(
      "Invalid or missing DeepSeek key. Set DEEPSEEK_API_KEY (or DEEP_SEEK_API_KEY) to a valid sk-* value.",
    );
  }

  if (!tavily || !/^tvly-/.test(tavily)) {
    throw new Error(
      "Invalid or missing TAVILY_API_KEY. Set TAVILY_API_KEY to a valid tvly-* value.",
    );
  }

  if (!process.env.DEEPSEEK_API_KEY && process.env.DEEP_SEEK_API_KEY) {
    process.env.DEEPSEEK_API_KEY = process.env.DEEP_SEEK_API_KEY;
  }
}

const internetSearch = tool(
  async ({
    query,
    maxResults = 5,
    topic = "general",
    includeRawContent = false,
  }) => {
    const tavilySearch = new TavilySearch({
      tavilyApiKey: process.env.TAVILY_API_KEY,
      maxResults,
      includeRawContent,
    });

    return await tavilySearch.invoke({
      query,
      topic,
    });
  },
  {
    name: "internet_search",
    description: "Perform an internet search using Tavily's API.",
    schema: z.object({
      query: z.string().min(1).describe("The search query to execute."),
      maxResults: z.number().int().min(1).max(20).optional().default(5),
      topic: z.enum(["general", "news"]).optional().default("general"),
      includeRawContent: z.boolean().optional().default(false),
    }),
  },
);

const researchInstructions = `You are an expert researcher. Your job is to conduct thorough research and then write a polished report.

You have access to an internet search tool as your primary means of gathering information.

## \`internet_search\`

Use this to run an internet search for a given query. You can specify the max number of results to return, the topic, and whether raw content should be included.
`;

loadKeys();

const agent = createDeepAgent({
  model: "deepseek:deepseek-chat",
  tools: [internetSearch],
  systemPrompt: researchInstructions,
});

const result = await agent.invoke({
  messages: [{ role: "user", content: "What is langgraph?" }],
});

console.log(
  "Final Result:",
  result.messages[result.messages.length - 1].content,
);
