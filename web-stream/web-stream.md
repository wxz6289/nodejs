Web Stream vs Node.js Stream

| 项目     | Web Streams API                                 | Node.js Streams                                    |
| -------- | ----------------------------------------------- | -------------------------------------------------- |
| 标准性   | WHATWG 标准，跨平台（浏览器、Deno）             | Node.js 特有                                       |
| API 风格 | Promise / async-await + `pipeTo()` 返回 promise | 基于事件和回调，使用 `.pipe()`                     |
| 类型支持 | 可传输任意类型 JavaScript 值                    | 通常 Buffer 或 string                              |
| 背压机制 | 自动管理                                        | 有需手动处理或依赖 pipe 方式                       |
| 转换 API | 使用 `TransformStream`                          | 使用 `stream.Transform`                            |
| 互操作性 | 与 Node 流可互转                                | 与 Web 流互转需显式调用转换方法([Better Stack][1]) |

[1]: https://betterstack.com/community/guides/scaling-nodejs/nodejs-streams-vs-web-streams-api/?utm_source=chatgpt.com "Node.js Streams vs. Web Streams API"

## Web Streams API

- ReadableStream
- WritableStream
- TransformStream
