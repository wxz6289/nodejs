import * as z from "zod";
import { createDeepAgent } from "deepagents";
import { tool } from "langchain";
import { ChatDeepSeek } from "@langchain/deepseek";

// export ANTHROPIC_API_KEY="sk-DBElaPUEwwHo94UzyjkNJL7steBMR5YoKwT4BefnCpjQqew1"
// export TAVILY_API_KEY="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"

const llm = new ChatDeepSeek({
  model: "deepseek-reasoner",
  temperature: 0,
});

const aiMsg = await llm.invoke([
  ["system", "You are a helpful assistant that provides weather information."],
  [
    "human",
    "I love the weather in New York, but I heard it's going to rain tomorrow. Can you tell me more about it?",
  ],
]);

console.log(aiMsg);

/* const getWeather = tool(
  ({ city }) => `It's sunny in ${city} today!`, {
  name: "get_weather",
  description: "Get the current weather in a given city.",
  schema: z.object({
    city: z.string().describe("The name of the city to get the weather for.")
  })
}
);

const agent = createDeepAgent({
  tools: [getWeather],
  system: "You are  a helpful assistant that provides weather information.",
});

async function main() {
  const response = await agent.invoke({
    messages: [{ role: "user", content: "What's the weather like in New York?" }]
  });
  console.log(response);
}

main();
 */
