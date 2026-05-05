import "dotenv/config";
import * as z from "zod";
import { createDeepAgent } from "deepagents";
import { tool } from "langchain";

function ensureModelKey() {
  const deepseek =
    process.env.DEEPSEEK_API_KEY || process.env.DEEP_SEEK_API_KEY;
  if (!deepseek || !/^sk-/.test(deepseek)) {
    throw new Error(
      "Invalid or missing DeepSeek key. Set DEEPSEEK_API_KEY (or DEEP_SEEK_API_KEY) to a valid sk-* value.",
    );
  }

  if (!process.env.DEEPSEEK_API_KEY && process.env.DEEP_SEEK_API_KEY) {
    process.env.DEEPSEEK_API_KEY = process.env.DEEP_SEEK_API_KEY;
  }
}

const getWeather = tool(({ city }) => `It's sunny in ${city} today!`, {
  name: "get_weather",
  description: "Get the current weather in a given city.",
  schema: z.object({
    city: z.string().describe("The name of the city to get the weather for."),
  }),
});

const agent = createDeepAgent({
  model: "deepseek:deepseek-chat",
  tools: [getWeather],
  system: "You are  a helpful assistant that provides weather information.",
});

async function main() {
  ensureModelKey();
  const response = await agent.invoke({
    messages: [
      { role: "user", content: "What's the weather like in New York?" },
    ],
  });
  console.log(response);
}

main();
