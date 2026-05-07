# Node.js `fs` 模块全景指南

按重要程度自顶向下组织：先抓主干（API 风格 / 高频操作），再补枝叶（FileHandle / 监听 / 权限 / 高级），最后给最佳实践与学习路径。

配套示例位于本目录其它文件（`01.readFile.js`、`02.truncate.mjs`、`03.*`、`stat.js`、`watch-fs-promise.js` 等）。

---

## 0. 优先级地图（先看这张表）

| 优先级 | 主题                                                          | 必须掌握           |
| ------ | ------------------------------------------------------------- | ------------------ |
| 高     | API 三种风格（Promise / Callback / Sync）选型                 | 入门第 1 课        |
| 高     | `readFile` / `writeFile` / `appendFile` / `unlink` / `rename` | 90% 业务都靠它们   |
| 高     | 错误码（`ENOENT` 等）与 `try/catch`                           | 健壮性根基         |
| 中高   | 目录：`mkdir(recursive)` / `rm` / `readdir(withFileTypes)`    | 工具脚本必备       |
| 中高   | 流：`createReadStream` / `createWriteStream` / `pipeline`     | 大文件必备         |
| 中高   | 元数据：`stat` / `lstat` / `chmod` / `chown`                  | 工程化常用         |
| 中     | `FileHandle` (`open`)、低层 `read/write` 带偏移               | 二进制/协议解析    |
| 中     | `cp` 递归复制 / `copyFile` / 链接 `link/symlink`              | 拷贝迁移           |
| 中     | `fs.watch` / `fs.watchFile`                                   | 热更新、构建工具   |
| 低     | 落盘语义：`fsync` / `fdatasync` / 原子写                      | 数据库/日志类      |
| 低     | TOCTOU 等安全主题                                             | 写库或多进程并发时 |

---

## 1. 三种 API 风格

`fs` 提供三种风格 + 两种句柄式补充，对应不同入口：

```js
import * as fs from "node:fs"; // 回调风格 + Sync 风格
import * as fsp from "node:fs/promises"; // Promise 风格（推荐）
import { createReadStream } from "node:fs"; // 流（大文件）
const fd = fs.openSync("a", "r"); // 文件描述符（低层）
const handle = await fsp.open("a", "r"); // FileHandle（推荐的低层）
```

| 风格            | 示例                   | 何时用                                     |
| --------------- | ---------------------- | ------------------------------------------ |
| Promise         | `await fsp.readFile()` | 业务代码默认选择                           |
| 回调            | `fs.readFile(p, cb)`   | 老代码、需要 error-first 接入              |
| 同步（`*Sync`） | `fs.readFileSync()`    | 仅启动期、CLI 一次性脚本，绝不在请求路径用 |
| 流              | `createReadStream`     | 大文件、网络转发、压缩                     |
| FileHandle      | `await fsp.open()`     | 随机读写、定长协议解析、需 `fsync`         |

经典误区：同步 API 会阻塞事件循环，单进程服务下并发请求会被它卡死。

---

## 2. 最高频 API（按使用频率排序）

### 2.1 读 / 写 / 追加

```js
import { readFile, writeFile, appendFile } from "node:fs/promises";

// 文本读取（不传 encoding 返回 Buffer）
const txt = await readFile("a.txt", "utf-8");

// 写入（默认 flag: 'w'，会截断或新建）
await writeFile("a.json", JSON.stringify(obj));

// 追加（默认 flag: 'a'）
await appendFile("app.log", `[${new Date().toISOString()}] hi\n`);
```

要点：

- `encoding` 决定返回值类型：`'utf-8'`/`'base64'`/`'hex'` 返回 string；不传返回 Buffer。
- `writeFile` 的 `data` 可以是 `string | Buffer | TypedArray | DataView | AsyncIterable | Stream`。
- 默认权限 `0o666`，受 `umask` 影响。

### 2.2 删除 / 重命名 / 复制

```js
import { unlink, rename, copyFile, cp, constants } from "node:fs/promises";

await unlink("old.txt"); // 删除文件
await rename("a.txt", "b.txt"); // 同设备内是原子操作
await copyFile("a.txt", "b.txt", constants.COPYFILE_EXCL); // 已存在则报错
await cp("srcDir", "dstDir", { recursive: true }); // 递归复制（Node 16.7+）
```

`copyFile` 的 mode 标志可按位或：

- `COPYFILE_EXCL`：目标已存在则失败
- `COPYFILE_FICLONE`：写时复制（COW，仅部分文件系统）
- `COPYFILE_FICLONE_FORCE`：强制 COW，不行就失败

### 2.3 路径检测：用 `stat` 不用 `exists`

```js
import { stat } from "node:fs/promises";

try {
  const s = await stat(p);
  if (s.isFile()) {
    /* ... */
  }
  if (s.isDirectory()) {
    /* ... */
  }
} catch (e) {
  if (e.code === "ENOENT") {
    /* 不存在 */
  } else throw e;
}
```

`fs.exists` 已废弃；`access` 也不推荐用于"先检查再操作"，会触发 TOCTOU（见 §11）。直接尝试 + 捕获错误码才是正解。

---

## 3. 目录操作

```js
import { mkdir, mkdtemp, rm, rmdir, readdir, opendir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// 递归创建（替代旧的 mkdirp）
await mkdir("a/b/c", { recursive: true });

// 创建唯一临时目录（前缀后会自动追加随机字符）
const tmp = await mkdtemp(join(tmpdir(), "myapp-"));

// 通用删除（rm -rf）；rmdir 仅能删空目录，已不推荐
await rm("a", { recursive: true, force: true });

// 列目录：withFileTypes 直接拿 Dirent，省一次 stat
const entries = await readdir(".", { withFileTypes: true });
for (const e of entries) {
  console.log(e.name, e.isDirectory());
}

// 异步迭代器：超大目录、需要边读边处理
for await (const dirent of await opendir(".")) {
  console.log(dirent.name);
}
```

选择口诀：

- 条目数已知且少：`readdir({ withFileTypes: true })`
- 条目数大 / 流式处理：`opendir` + `for await...of`
- 递归遍历：`readdir(p, { recursive: true })`（Node 20+）或自己写 + 队列

---

## 4. 流（大文件 / 转发场景）

```js
import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

await pipeline(
  createReadStream("big.log"),
  createGzip(),
  createWriteStream("big.log.gz"),
);
```

要点：

- 始终用 `stream/promises` 的 `pipeline` 替代裸 `pipe`：自动处理错误传播 + 资源清理。
- `createReadStream(path, { start, end, highWaterMark })` 可做范围读取（断点续传、HTTP Range）。
- `createWriteStream` 写入时遵守背压：`write()` 返回 `false` 要等 `'drain'`，pipeline 内部已处理。
- 流也是 `AsyncIterable`：`for await (const chunk of createReadStream(p)) { ... }`。

---

## 5. 元数据与权限

```js
import { stat, lstat, chmod, chown, utimes } from "node:fs/promises";

const s = await stat("a.txt");
s.size; // 字节
s.mtime;
s.atime;
s.ctime;
s.birthtime;
s.mode.toString(8); // 八进制权限位
s.isFile();
s.isDirectory();
s.isSymbolicLink();

await chmod("a.sh", 0o755);
await chown("a.txt", uid, gid);
await utimes("a.txt", new Date(), new Date());
```

`stat` vs `lstat`：

- `stat` 跟随符号链接，返回目标信息。
- `lstat` 不跟随，返回链接本身（用它判断 `isSymbolicLink`）。

---

## 6. 链接

```js
import { link, symlink, readlink, realpath, unlink } from "node:fs/promises";

await link("real.txt", "hard.txt"); // 硬链接：同一 inode，删一个不影响另一个
await symlink("real.txt", "soft.txt"); // 符号链接：独立文件，存路径
await readlink("soft.txt"); // 读取符号链接目标
await realpath("soft.txt"); // 解析为真实绝对路径（会触磁盘）
await unlink("soft.txt"); // 删除链接（不影响目标，除非引用归零）
```

---

## 7. `FileHandle` / 文件描述符（低层）

适用于：定长二进制、随机偏移读写、需要 `fsync`、需要持有文件引用以避免 TOCTOU。

```js
import { open } from "node:fs/promises";

let fh;
try {
  fh = await open("packet.bin", "r+");

  // 1) 读取 12 字节文件头
  const head = Buffer.alloc(12);
  await fh.read(head, 0, 12, 0); // (buf, offset, length, position)

  // 2) 在偏移 256 处写入
  await fh.write(Buffer.from("PAYLOAD"), 0, 7, 256);

  // 3) 截断
  await fh.truncate(1024);

  // 4) 强制落盘（数据 + 元信息 / 仅数据）
  await fh.sync(); // fsync
  await fh.datasync(); // fdatasync
} finally {
  await fh?.close(); // 必须关闭，否则泄漏 FD（最终触发 EMFILE）
}
```

`FileHandle` vs 数字 FD（`fs.openSync` 返回 number）：

- `FileHandle` 是对象，方法形式更安全，首选。
- 数字 FD 用 `fs.read/write/close` 配套，老代码或与 C 模块互操作时见。

---

## 8. 文件打开标志（`flag`）速查

| flag         | 含义          | 文件不存在 | 文件存在      |
| ------------ | ------------- | ---------- | ------------- |
| `r`          | 读            | 报错       | 打开          |
| `r+`         | 读写          | 报错       | 打开          |
| `w`          | 写            | 创建       | 截断          |
| `w+`         | 读写          | 创建       | 截断          |
| `wx` / `wx+` | 排他写 / 读写 | 创建       | 报错 `EEXIST` |
| `a`          | 追加          | 创建       | 末尾追加      |
| `a+`         | 读 + 追加     | 创建       | 末尾追加      |
| `ax` / `ax+` | 排他追加      | 创建       | 报错 `EEXIST` |

`x` 后缀代表原子性新建，是防覆盖、防 TOCTOU 的关键武器。

---

## 9. 文件 / 目录监听

```js
import { watch } from "node:fs/promises"; // Node 15.9+ 异步迭代器版

const ac = new AbortController();
setTimeout(() => ac.abort(), 60_000);

try {
  for await (const ev of watch("./src", {
    recursive: true,
    signal: ac.signal,
  })) {
    console.log(ev.eventType, ev.filename); // 'rename' | 'change'
  }
} catch (e) {
  if (e.name !== "AbortError") throw e;
}
```

| API            | 机制                                                   | 优点         | 缺点                                                                                |
| -------------- | ------------------------------------------------------ | ------------ | ----------------------------------------------------------------------------------- |
| `fs.watch`     | 操作系统通知（inotify/FSEvents/ReadDirectoryChangesW） | 高效、低延迟 | 跨平台事件不完全一致；`recursive` 仅 macOS/Windows 原生支持，Linux 需 Node 20+ 模拟 |
| `fs.watchFile` | 轮询 `stat`                                            | 跨平台稳定   | 有延迟、消耗 CPU                                                                    |

实战建议：开发态用 `fs.watch`；需要严格可靠的生产监听用专门库（chokidar）。

---

## 10. 数据落盘与原子写

`writeFile` 完成只代表数据交给 OS 缓冲，不代表写入磁盘。掉电会丢。

### 10.1 强制落盘

```js
const fh = await open(p, "r+");
await fh.sync(); // fsync —— 数据 + 元数据
// 或
await fh.datasync(); // fdatasync —— 仅数据，性能更好
await fh.close();
```

### 10.2 原子写入（崩溃安全）

```js
import { rename, open } from "node:fs/promises";
import { randomUUID } from "node:crypto";

async function atomicWrite(target, data) {
  const tmp = `${target}.${randomUUID()}.tmp`;
  const fh = await open(tmp, "w");
  try {
    await fh.writeFile(data);
    await fh.sync(); // 关键：先把临时文件刷盘
  } finally {
    await fh.close();
  }
  await rename(tmp, target); // rename 在同一文件系统内是原子操作
}
```

这是日志库、数据库、配置写入的标准做法。

---

## 11. 安全：TOCTOU 与路径注入

### 11.1 TOCTOU（Time-Of-Check-To-Time-Of-Use）

```js
// 反模式
if (await access(p, R_OK)) {
  // 检查
  return await readFile(p); // 此刻文件可能被替换/删除
}

// 推荐：直接尝试 + 捕获错误码
try {
  return await readFile(p);
} catch (e) {
  if (e.code === "ENOENT") return null;
  throw e;
}

// 推荐：不希望覆盖时用 'wx'
await writeFile(p, data, { flag: "wx" });
```

防护原则：原子操作优先、直接尝试、用合适的 flag、持有 FileHandle。

### 11.2 路径遍历（Path Traversal）

```js
import { resolve, relative } from "node:path";

function safeJoin(root, userPath) {
  const abs = resolve(root, userPath);
  if (relative(root, abs).startsWith("..")) throw new Error("illegal path");
  return abs;
}
```

要点：

- 用户输入永远 `path.resolve` + 边界校验。
- 拒绝包含 `\0` 的路径（`fs` 会抛 `ERR_INVALID_ARG_VALUE`，但提前校验更稳）。
- 限制可访问根目录、最小权限运行进程。

---

## 12. 常见错误码（`err.code`）

| 码                   | 含义                                  | 常见处理                        |
| -------------------- | ------------------------------------- | ------------------------------- |
| `ENOENT`             | 路径不存在                            | 视为"无"返回默认值              |
| `EEXIST`             | 已存在（带 `x` flag、`mkdir` 非递归） | 返回已有资源或重试              |
| `EACCES` / `EPERM`   | 权限不足                              | 提示用户、改 mode/owner         |
| `EISDIR` / `ENOTDIR` | 类型不匹配                            | 校验输入路径                    |
| `EMFILE` / `ENFILE`  | 打开文件过多                          | 关 FD、用并发限流（如 p-limit） |
| `EBUSY`              | 资源占用                              | 重试 / 等待                     |
| `ELOOP`              | 符号链接过深                          | 检查链接环                      |
| `ENOSPC`             | 磁盘满                                | 上层告警                        |
| `EXDEV`              | 跨设备 rename                         | 改用"复制 + 删除"               |

---

## 13. 性能注意点

1. 不要在循环中 `await fs.x`：除非有顺序依赖，否则用 `Promise.all` + 限流（`p-limit`）。
2. 避免大量 `stat`：`readdir({ withFileTypes: true })` 一次到位。
3. 大文件用流：`createReadStream` + `pipeline`；不要 `readFile` 一把梭（V8 Buffer 上限 ~2GB，且占内存）。
4. 批量写入：用 `writev` 或 `createWriteStream` 累积，比循环 `writeFile` 快得多。
5. 复用 FileHandle：高频读写同一文件时打开一次、复用，最后关闭。
6. 目录扫描走 `opendir`：避免一次性把几十万条目放进数组。
7. 谨用 `fs.watch` 的 `recursive: true`：在 Linux 上代价较高（Node 20+ 才原生支持）。

---

## 14. 最佳实践清单

1. 业务代码统一 `fs/promises` + `async/await`，把 `*Sync` 限制在启动/CLI。
2. error-first 心态：永远用 `try/catch`，按 `err.code` 分支。
3. 检查不如尝试：废弃 `exists`/`access` 的"先检查"模式，避免 TOCTOU。
4. 资源必关：`FileHandle`、`opendir`、`createReadStream` 都要保证关闭/销毁；`finally` + 可选链 `?.close()`。
5. 路径处理走 `path` 模块：`resolve(__dirname, ...)`、跨平台用 `path.sep`、行尾用 `os.EOL`。
6. 关键数据原子写：临时文件 → `fsync` → `rename`。
7. 大文件走流 + `pipeline`，背压由 `pipeline` 自动处理。
8. 并发限流：批处理 N 个文件用 `p-limit`/`p-queue`，避免 `EMFILE`。
9. 跨设备 `rename` 退化为复制：捕获 `EXDEV` 改 `cp` + `unlink`。
10. 测试态用 `mkdtemp(os.tmpdir(), ...)`，结束 `rm(..., { recursive: true })`，绝不污染仓库。
11. 生产监听用 chokidar 等专业库，开发态可用原生 `watch`。
12. 安全输入校验：用户传入路径用 `resolve` + `relative` 校验是否越界根目录。

---

## 15. 学习路径（建议路线图）

每一阶段都建议在本目录下用脚手架脚本（`01.readFile.js`、`stat.js`、`watch-fs-promise.js` 等）做对照练习。

### 阶段 1 入门（半天）

- 目标：能用 `fs/promises` 完成读写删改、目录增删、错误处理。
- 任务：
  1. 写一个 `cat` 命令：读取参数文件并输出。
  2. 写一个 `cp` 脚本：支持文件到文件、文件到目录、`--force` 标志。
  3. 用 `mkdir({ recursive })` + `writeFile` 生成一棵示例目录树。
- 知识点：§1、§2、§3、§12。

### 阶段 2 熟练（1~2 天）

- 目标：能用流处理大文件，能用 `stat` 做工程化判断。
- 任务：
  1. 写一个 `du -sh`：递归统计目录大小（`opendir` + 异步迭代）。
  2. 写一个 `gzip` 工具：`createReadStream` -> `createGzip` -> `createWriteStream`，用 `pipeline`。
  3. 写一个简易日志切割：按大小翻滚 `app.log` -> `app.1.log`。
- 知识点：§4、§5、§13。

### 阶段 3 进阶（2~3 天）

- 目标：理解 `FileHandle`、原子写、并发与可靠性。
- 任务：
  1. 实现 `atomicWriteJSON(path, obj)`：临时文件 + `fsync` + `rename`。
  2. 用 `FileHandle` 解析 PNG / ZIP 文件头（按偏移读取定长字节）。
  3. 实现并发限流的目录复制工具：`p-limit` + `cp`。
- 知识点：§7、§8、§10、§13。

### 阶段 4 高级（按需）

- 目标：监听、安全、与系统/容器交互。
- 任务：
  1. 用 `fs.watch` + `AbortController` 做一个简易热重载。
  2. 写一个受限根目录文件服务，覆盖路径遍历、符号链接逃逸。
  3. 把 §10 的原子写抽成独立小库，覆盖 `EXDEV`、断电、并发场景。
- 知识点：§9、§11、§14。

---

## 16. 与 `fs` 紧密相关的兄弟模块（一并掌握）

- `node:path`：仅做字符串：`join` / `resolve` / `normalize` / `dirname` / `basename` / `extname`
- `node:os`：`tmpdir()` / `homedir()` / `EOL` / `cpus()`
- `node:stream` 与 `node:stream/promises`：`pipeline` / Transform 流
- `node:zlib`：`createGzip` / `createBrotliCompress`
- `node:crypto`：`randomUUID()`（原子写临时名）、`createHash`（流式哈希）
- `node:url`：`fileURLToPath(import.meta.url)`（ESM 中替代 `__dirname`）

---

## 17. 速查图

```
节点应用 -> fs/promises (业务首选)
            读写：    readFile / writeFile / appendFile / unlink / rename
            目录：    mkdir / rm / readdir(withFileTypes) / opendir
            元数据：  stat / lstat / chmod / chown / utimes
            链接：    link / symlink / realpath
            低层：    open() -> FileHandle (read/write/sync/truncate/close)
            监听：    watch (AsyncIterable + AbortSignal)

业务管线 -> createReadStream -> Transform -> createWriteStream
            用 stream/promises.pipeline 处理错误与背压

落盘需求 -> writeTmp -> fh.sync() -> rename(tmp, target)  原子写

启动期/CLI -> 允许 *Sync；请求路径绝不使用
```

一句话总结：fs/promises 打天下；流处理大文件；FileHandle 处理底层；`stat` 判断、`stream/promises.pipeline` 兜底；写入要 `fsync` + `rename` 才算真正持久化。
