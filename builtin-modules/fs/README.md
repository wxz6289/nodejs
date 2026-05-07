# Node.js 内建模块：`process` / `os` / `path` / `fs` 要点整理

> 基于本目录 `process-os-file.nnb` 内容提炼，按「进程 → 系统 → 路径 → 文件 → 目录」分层组织，主次分明，便于速查与查漏补缺。

---

## 一、`process`：当前 Node 进程

`process` 是全局对象，关注 **当前进程的运行状态与控制**。

### 1. 关键属性（只读信息）

| 属性                    | 说明                                      |
| ----------------------- | ----------------------------------------- |
| `argv0` / `argv`        | 启动命令、命令行参数                      |
| `arch` / `platform`     | CPU 架构、操作系统平台                    |
| `cwd()`                 | 当前工作目录                              |
| `execPath` / `execArgv` | Node 可执行文件路径、传给 Node 本身的参数 |
| `pid` / `ppid`          | 进程 ID、父进程 ID                        |
| `version` / `versions`  | Node 版本、依赖库版本                     |
| `env`                   | 环境变量对象                              |

### 2. 资源 / 时间度量

- `cpuUsage()` — CPU 用户/系统态时间（微秒）
- `memoryUsage()` — RSS、heapTotal、heapUsed、external、arrayBuffers
- `resourceUsage()` — 更细粒度资源使用统计
- `uptime()` — 进程已运行秒数
- `hrtime.bigint()` — 纳秒级单调高精度时间戳，**计时差值首选**（不要用 `Date.now()` 做性能测量）

### 3. 进程控制 / 权限

- `chdir(path)` — 改变 cwd
- `exit(code?)` — 立即退出进程
- `kill(pid, signal?)` — 向其他进程发送信号
- `nextTick(fn)` — 在当前操作完成后、下一次事件循环之前回调（最高优先级微任务）
- `setuid()` / `setgid()` / `getuid()` / `geteuid()` / `getgid()` — Unix 用户/组身份
- `umask(mask?)` — 设置或读取新建文件默认权限掩码

> 经验：测量耗时用 `hrtime.bigint()`；优雅退出用 `exit` + 监听 `SIGINT/SIGTERM`；优先级最高的延迟用 `nextTick`。

---

## 二、`os`：系统级信息

只读地暴露 **操作系统级别** 信息（不属于当前进程）。

| API                                                    | 用途                                  |
| ------------------------------------------------------ | ------------------------------------- |
| `arch()` / `platform()` / `type()` / `release()`       | 架构 / 平台 / 内核类型 / 版本         |
| `endianness()`                                         | 字节序（`'BE'`/`'LE'`）               |
| `cpus()`                                               | CPU 核心信息数组                      |
| `totalmem()` / `freemem()`                             | 总内存 / 空闲内存                     |
| `loadavg()`                                            | 1/5/15 分钟系统负载（Windows 全为 0） |
| `uptime()`                                             | 系统已运行秒数                        |
| `hostname()` / `userInfo()` / `homedir()` / `tmpdir()` | 主机名 / 当前用户 / 家目录 / 临时目录 |
| `networkInterfaces()`                                  | 网卡信息（含 IP）                     |
| `getPriority()` / `setPriority()`                      | 进程优先级（nice 值）                 |
| `EOL`                                                  | 平台行结束符（`'\n'` 或 `'\r\n'`）    |

> 跨平台脚本写文件、拼临时目录时，记得使用 `os.EOL` 与 `os.tmpdir()`，避免硬编码。

---

## 三、`path`：路径处理（不访问磁盘）

`path` 模块是 `fs` 的纯字符串补充，**只做语义计算，不会触碰文件系统**。

### 1. 拆分与拼接

```js
import { dirname, basename, extname, sep } from "path";

basename("src/pkg/test.js"); // 'test.js'
extname("src/pkg/test.js"); // '.js'
dirname("src/pkg/test.js"); // 'src/pkg'
sep; // '/' 或 '\\'
```

### 2. 三种路径规范化函数（最易混淆）

| 函数               | 是否触发到绝对路径                                                            | 典型用途             |
| ------------------ | ----------------------------------------------------------------------------- | -------------------- |
| `normalize(p)`     | ❌ 仅折叠 `.` `..` `//`                                                       | 清理一段字符串路径   |
| `join(...segs)`    | ❌ 单纯拼接 + 规范化                                                          | **拼路径片段**       |
| `resolve(...segs)` | ✅ 从右向左累积，遇到绝对路径就以它为根，最终一定返回绝对路径，否则相对 `cwd` | **得到一个绝对路径** |

```js
normalize("a/./b/../c//d/"); // 'a/c/d/'
join(".", "a", "//b", "c"); // 'a/b/c'
resolve("a", "//b", "c"); // '/b/c'   ← 绝对路径覆盖前面
resolve(); // === process.cwd()
```

> 口诀：**join 拼，resolve 锚定，normalize 清洗**。

### 3. `fs.realpath` / `realpathSync`

- 与 `path.resolve` 不同，**会真实访问磁盘**，把符号链接、`..`、`.` 全部展开为真实绝对路径。

---

## 四、`fs`：文件系统

### 0. API 风格全景

`fs` 提供 **5 种风格** 的 API，按需选择：

| 风格             | 入口                                          | 特点                                            |
| ---------------- | --------------------------------------------- | ----------------------------------------------- |
| Promise          | `import { x } from 'fs/promises'`             | 推荐，配合 `await`                              |
| 异步回调         | `import { x } from 'fs'`                      | error-first 回调                                |
| 同步             | `xSync`                                       | 简单脚本 / 启动期使用                           |
| 文件描述符（FD） | `openSync`/`readSync`/`writeSync`/`closeSync` | 低层、可指定偏移量与长度                        |
| FileHandle       | `fs/promises` 的 `open()` 返回对象            | FD 的对象封装，自带 `read/write/close/truncate` |

> 选型建议：业务代码统一用 **Promise 风格**；性能敏感、二进制定长读写、需要 seek 时再用 FD/FileHandle。

---

### 1. 读取文件

#### 一次性读

```js
// 同步：返回 Buffer，传 encoding 返回字符串
readFileSync("./a.txt"); // <Buffer ...>
readFileSync("./a.txt", "utf-8"); // 'hello'

// 回调
readFile("./a.txt", "utf-8", (err, content) => {});

// Promise（推荐）
const content = await readFile("./a.txt", "utf-8");
```

#### 流式读（适合大文件）

```js
createReadStream(filename, { flags: "r", encoding: "utf8" }).pipe(
  process.stdout,
);
```

#### 低层精细读（FileHandle / FD）

```js
const fd = await open("./a.bin");
const buf = Buffer.alloc(400);
const { bytesRead } = await fd.read(buf, 0, 400, 0); // (buffer, offset, length, position)
await fd.close();
```

> 适用：读取二进制文件头、随机访问、按定长块解析协议格式。

---

### 2. 写入文件

```js
// 一次性
writeFileSync(p, JSON.stringify(obj));
await writeFile(p, JSON.stringify(obj));

// 追加
await appendFile(p, "\n更多内容");

// 流式
const out = createWriteStream(p);
for (let i = 0; i < 10; i++) out.write(`${i}\n`);
out.end();

// 多缓冲一次写入
await fd.writev([buf1, buf2, buf3]);
```

#### 文件打开模式（`flag`）

| flag         | 含义                            |
| ------------ | ------------------------------- |
| `r`          | 只读                            |
| `r+`         | 读写（不截断）                  |
| `w`          | 只写（截断或新建）              |
| `w+`         | 读写（截断或新建）              |
| `wx` / `wx+` | 类似 `w`/`w+`，但文件存在则报错 |
| `a`          | 追加（保留原内容）              |
| `a+`         | 追加 + 读                       |

#### 截断与持久化

- `truncate(path, len?)` / `fileHandle.truncate(len)` / `ftruncate(fd, len, cb)` —— 截断到指定长度。
- **写入只意味着交给 OS，不一定落盘**。需要强落盘：`fsync(fd)` / `fsyncSync(fd)`（**只接收 FD，无路径版本**）。日志/数据库类应用必须显式 fsync。

---

### 3. 文件操作（移动 / 复制 / 链接 / 删除）

| API                          | 作用                                                                                          |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| `copyFile(src, dest, mode?)` | 复制文件；`mode` 用 `constants.COPYFILE_EXCL`（已存在则失败）、`COPYFILE_FICLONE`（写时复制） |
| `rename(oldPath, newPath)`   | 移动 / 重命名（同设备内是原子操作）                                                           |
| `link(existing, newPath)`    | 创建 **硬链接**（同 inode）                                                                   |
| `symlink(target, path)`      | 创建 **符号链接**（独立 inode，指向路径）                                                     |
| `unlink(path)`               | 删除文件 / 符号链接（不删硬链接所指内容除非引用计数为 0）                                     |

---

### 4. 文件元数据

```js
const s = await stat(p);
s.size; // 字节数
s.mode.toString(8); // 八进制权限位 100755
s.isFile() / isDirectory() / isSymbolicLink() / isBlockDevice() / isFIFO();
s.atime / mtime / ctime / birthtime;
```

相关 API：

- `chmod(path, mode)` — 改权限位（`0o755`）
- `chown(path, uid, gid)` — 改所属用户/组
- `utimes(path, atime, mtime)` — 改访问/修改时间
- `lstat(path)` — 同 `stat` 但 **不跟随符号链接**

---

### 5. 目录操作

| API                                   | 用途 / 关键参数                                                              |
| ------------------------------------- | ---------------------------------------------------------------------------- |
| `mkdir(p, { recursive: true })`       | 递归创建多级目录（替代旧的 mkdirp）                                          |
| `mkdtemp(prefix)`                     | 创建唯一的临时目录，返回其完整路径，常配合 `os.tmpdir()`                     |
| `rmdir(p)`                            | 仅删空目录（已不推荐，由 `rm` 替代）                                         |
| `rm(p, { recursive, force })`         | 通用删除，等价 `rm -rf`                                                      |
| `readdir(p, { withFileTypes: true })` | 读取目录条目；`withFileTypes` 拿到 `Dirent`，可直接判定类型（避免再 `stat`） |
| `opendir(p)` + `for await...of`       | 异步迭代，**适合超大目录**（避免一次性加载）                                 |

`readdir` vs `opendir` 选择：

- 条目少 → `readdir`，简单。
- 条目多 / 需要边读边处理 → `opendir` + 异步迭代器。

---

## 五、关键陷阱与最佳实践（补充）

1. **路径要么相对要么用 `path.resolve`**：依赖 `process.cwd()` 的相对路径在不同启动目录下结果不同，库代码尽量用 `path.resolve(__dirname, ...)`。
2. **永远 `await fd.close()`**：`open` 后必须在 `finally` 中关闭，否则泄漏文件描述符（`EMFILE`）。
3. **错误对象有 `code`**：用 `err.code` 判断（`ENOENT`/`EACCES`/`EEXIST`/`EISDIR`/`ENOTDIR`/`EMFILE` 等）比看消息字符串可靠。
4. **大文件别用 `readFile`**：会一次性加载到内存（V8 Buffer 上限 ~2GB），改用 `createReadStream` + `pipeline`。
5. **`writeFile` 不是原子的**：进程崩溃可能留下半截文件。原子写法：`writeFile(tmp) → fsync → rename(tmp, target)`。
6. **跨平台**：拼路径用 `path.join`、行尾用 `os.EOL`、临时目录用 `os.tmpdir()`，权限位在 Windows 上语义有限。
7. **监控变化用 `fs.watch` / `fs.watchFile`**（本 notebook 未涉及，但属于常用补充）：`watch` 基于 OS 通知、性能好但事件不完全跨平台一致；`watchFile` 基于轮询、稳定但有延迟。
8. **流必须处理背压与错误**：用 `stream.pipeline`（`node:stream/promises`）替代 `pipe`，自动传播错误并清理。

---

## 六、速查图

```
进程层  process.*           （我自己 — pid/cwd/exit/uid/hrtime）
系统层  os.*                （我所在的机器 — cpu/mem/tmpdir/EOL）
语义层  path.*              （只算字符串 — join/resolve/normalize）
真实层  fs / fs/promises    （读写磁盘 — 同步/异步/流/FD/FileHandle）
```

按「自上而下」选择 API：能用 `path` 解决就别 `realpath`，能用 `readFile` 就别开 FD，能用流就别一次性读。
