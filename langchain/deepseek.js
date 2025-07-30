import OpenAI from "openai";

const openai = new OpenAI({
  baseURL: "https://api.deepseek.com",
  apiKey: "sk-d2f808e284e04b35a18018911583c25b",
});

async function main() {
  const completion = await openai.chat.completions.create({
    messages: [{ role: "system", content: "前端开发如何快速跟上时代的发展？" }],
    model: "deepseek-chat",
  });

  console.log(completion.choices[0].message.content);
}

main();
