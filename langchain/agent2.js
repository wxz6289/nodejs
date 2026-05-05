import * as z from "zod";
import { createDeepAgent } from "deepagents";
import { tool } from "langchain";
import { ChatDeepSeek } from "@langchain/deepseek";

// export DEESEEK_API_BASE = "https://api.deepseek.com";
// export DEESEEK_API_KEY = "sk-d2f808e284e04b35a18018911583c25b"

const getWeather = tool(({ city }) => `It's sunny in ${city} today!`, {
  name: "get_weather",
  description: "Get the current weather in a given city.",
  schema: z.object({
    city: z.string().describe("The name of the city to get the weather for."),
  }),
});

// 使用 ChatDeepSeek，通过环境变量 `DEESEEK_API_KEY` 与 `DEESEEK_API_BASE` 指向 DeepSeek
const llm = new ChatDeepSeek({
  model: "deepseek-reasoner",
  temperature: 0,
});

const agent = createDeepAgent({
  model: llm,
  tools: [getWeather],
  systemPrompt:
    "You are a helpful assistant that provides weather information.",
});

async function main() {
  try {
    const response = await agent.invoke({
      messages: [
        { role: "user", content: "What's the weather like in New York?" },
      ],
    });
    console.log(response);
  } catch (err) {
    console.error("Agent error:", err.message || err);
    // 如果 DeepSeek 要求返回 reasoning_content，可回退为直接调用 OpenAI 兼容的 DeepSeek 接口
    if (
      err &&
      err.message &&
      err.message.includes("Missing `reasoning_content`")
    ) {
      console.log("Falling back to direct DeepSeek HTTP call...");
      try {
        const base =
          process.env.OPENAI_API_BASE || process.env.DEESEEK_API_BASE;
        const key = process.env.OPENAI_API_KEY || process.env.DEESEEK_API_KEY;
        if (!base || !key)
          throw new Error(
            "Missing OPENAI_API_BASE/OPENAI_API_KEY or DEESEEK_API_BASE/DEESEEK_API_KEY",
          );
        const url = `${base.replace(/\/$/, "")}/v1/chat/completions`;
        const payload = {
          model: "deepseek-reasoner",
          messages: [
            { role: "user", content: "What's the weather like in New York?" },
          ],
        };
        const resp = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${key}`,
          },
          body: JSON.stringify(payload),
        });
        const j = await resp.json();
        if (resp.ok) {
          // 输出模型原始返回内容（按 DeepSeek/ OpenAI 接口格式）
          console.log("Direct model response:", JSON.stringify(j, null, 2));
          // 尝试打印最可能的文本内容
          const text =
            j.choices?.[0]?.message?.content || j.choices?.[0]?.text || null;
          if (text) console.log("Answer:", text);
        } else {
          console.error("Direct call failed:", resp.status, j);
        }
      } catch (e2) {
        console.error("Fallback HTTP call error:", e2);
      }
    }
  }
}

main();
