# Node.js与浏览器的区别

| 维度            | Node.js                                 | 浏览器                                  |
| --------------- | --------------------------------------- | --------------------------------------- |
| 运行环境        | 后端/服务器端                           | 前端/客户端                             |
| JavaScript 引擎 | V8（独立运行）                          | V8（Chrome）、SpiderMonkey（Firefox）等 |
| API 支持        | 提供文件系统、网络、进程等原生 Node API | 提供 DOM、BOM、Web API 等               |
| 全局对象        | `global`、`process`                     | `window`、`document`                    |
| 模块系统        | CommonJS (`require`) + ESModules        | 原生支持 ESModules (`import`)           |
| 安全模型        | 可信环境                                | 沙箱环境，限制访问本地资源              |
| I/O 模型        | 非阻塞异步 I/O，适合高并发              | 主要用于用户交互，I/O 很少              |

## API对比

| 功能     | Node.js                        | 浏览器                                    |
| -------- | ------------------------------ | ----------------------------------------- |
| 文件读写 | ✅ `fs.readFile` 等            | ❌ 不支持直接访问本地文件系统             |
| 进程管理 | ✅ `process`、`child_process`  | ❌ 无权限                                 |
| 网络服务 | ✅ 可创建 HTTP 服务器          | ❌ 只能发起请求（如 `fetch`）             |
| DOM 操作 | ❌                             | ✅ 可访问 `document` 等                   |
| 定时器   | ✅ `setTimeout`、`setInterval` | ✅ 相同 API                               |
| 存储     | ✅ 使用文件或数据库            | ✅ 有 `localStorage`、`sessionStorage` 等 |
| 多线程   | ✅ `worker_threads`            | ✅ `Web Workers`，但受限较多              |

## 模块系统

Node.js 使用 CommonJS 模块系统（`require`）和 ESModules（`import`），而浏览器主要支持 ESModules。
浏览器的模块系统更注重前端资源的加载和依赖管理。

## 异步模型与事件循环

- Node.js 的事件循环实现方式和浏览器不同，尤其在 nextTick、Promise、setTimeout 的执行顺序上。
- Node.js 引入了 process.nextTick、setImmediate 等独有 API。
- 浏览器主要基于宏任务和微任务队列。

## 安全和权限模型

浏览器运行在受限环境中，无法直接访问文件系统、系统资源，保障用户安全。
Node.js 运行在服务器或本地，无安全沙箱，因此具有更强的访问能力，也更需要防范安全风险。
