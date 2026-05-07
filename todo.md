# Node.js 系统化复习计划

内置模块

- fs → path → process → url → http → events → timers
- stream → buffer → util → crypto
- child_process → net → worker_threads
- child_process → net → worker_threads

- 生产实践中的关键知识点
- 面试中常考内容
- 新技术栈
- 与现代后端体系（NestJS、BFF、微服务等）对接能力

## 🗓️ 第 1 周：Node.js 基础与核心模块

### 🎯 目标

- 掌握 Node.js 的执行模型、模块系统、事件机制
- 熟悉核心模块和异步编程模式

### ✅ 内容安排

| 主题     | 子项                                                      |
| -------- | --------------------------------------------------------- |
| 运行机制 | 单线程、事件循环、Call Stack、Task Queue、Microtask Queue |
| 模块系统 | CommonJS vs ESM、模块缓存、require 原理                   |
| 核心模块 | `fs`、`path`、`http`、`stream`、`events`、`os`            |
| 异步编程 | 回调、Promise、Async/Await、事件驱动                      |

### 📚 推荐资料

- 官方文档： [https://nodejs.org/en/docs](https://nodejs.org/en/docs)
- 《Node.js 深入浅出》第一章～第五章
- 实战题：使用 `http.createServer()` 实现一个简单服务端

---

## 🗓️ 第 2 周：高级特性与性能调优

### 🎯 目标

- 掌握事件循环、进程模型、内存管理
- 理解性能优化点

### ✅ 内容安排

| 主题     | 子项                                                                   |
| -------- | ---------------------------------------------------------------------- |
| 事件循环 | `setImmediate` vs `setTimeout` vs `process.nextTick`、`queueMicrotask` |
| 多进程   | `child_process`、`cluster` 模块、Worker Threads                        |
| 性能调优 | GC 原理、内存泄漏定位、`--inspect` 调试                                |
| 异常处理 | try/catch、全局异常、`uncaughtException`、`unhandledRejection`         |

### 🛠️ 实战任务

- 使用 `cluster` 模拟多核部署
- 使用 `heapdump` + `chrome://inspect` 分析内存泄漏

---

## 🗓️ 第 3 周：构建后端服务与项目实践

### 🎯 目标

- 用 Node.js 构建 API 服务
- 熟悉框架选型（Express、Koa、NestJS）
- 实现中间件、JWT、上传、文件处理等常用功能

### ✅ 内容安排

| 主题         | 子项                                |
| ------------ | ----------------------------------- |
| Web 框架     | Express vs Koa，项目组织结构        |
| RESTful 接口 | 中间件设计、请求校验、日志系统      |
| 文件处理     | Multer、FormData 上传、文件系统操作 |
| 身份认证     | JWT 登录、cookie/session、安全实践  |

### 🛠️ 实战任务

- 编写一个 RESTful 风格的博客接口服务（CRUD、登录、权限）
- 可加 Swagger 文档支持

---

## 🗓️ 第 4 周：BFF、测试、安全与工程实践

### 🎯 目标

- 将 Node.js 用于实际工程
- 强化安全性、测试能力和服务稳定性

### ✅ 内容安排

| 主题     | 子项                                                                   |
| -------- | ---------------------------------------------------------------------- |
| BFF 模式 | 什么是 BFF、如何解耦前后端逻辑、GraphQL BFF                            |
| 接口测试 | Jest、Supertest、接口模拟、mock 文件                                   |
| 安全     | XSS/CSRF/CORS、helmet、rate limit、防暴力破解                          |
| 工程实践 | ESM 转型、ts-node、配置管理（dotenv）、接口规范化、日志记录（winston） |

### 🛠️ 实战任务

- 使用 Express/Koa + TypeScript 搭建 BFF 层，对接一个假设的前端系统
- 使用 `Jest` 编写单元/集成测试
- 加入安全防护中间件

---

## 🔁 持续进阶（长期积累）

| 方向         | 推荐内容                                   |
| ------------ | ------------------------------------------ |
| 微服务       | 使用 `pm2`/`Docker` 部署、服务注册与治理   |
| NestJS       | 使用 TypeScript + 装饰器构建模块化后端项目 |
| 消息队列     | Kafka、RabbitMQ、Redis Pub/Sub             |
| 监控与稳定性 | Prometheus、Grafana、日志采集、接口熔断    |
| 服务端渲染   | Next.js / Nuxt3 与 Node.js 的配合          |

---

## 📄 附加：面试常考题建议复习

- Node 事件循环和异步机制（必考）
- 模块系统及差异（CommonJS vs ESM）
- 如何处理大文件上传和流式传输
- 如何设计中间件
- 如何解决 CORS 和安全问题
- 如何进行接口测试和性能优化
- Node.js 中的多进程如何实现（cluster、child_process）
