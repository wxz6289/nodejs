# Node.js fs (文件系统) 模块文档

Node.js 的 `fs` 模块提供了与文件系统交互的 API。本文档总结了主要的文件操作方法和最佳实践。

规范化应该只用于比较，而不能用于修改数据。

## 目录

- [fs.promises API](#fspromises-api)
- [FileHandle API](#filehandle-api)
- [同步 vs 异步 vs Promise](#同步-vs-异步-vs-promise)
- [常用示例](#常用示例)
- [最佳实践](#最佳实践)

---

## fs.promises API

fs.promises 提供了基于 Promise 的文件系统操作，是现代 Node.js 应用的推荐方式。

### 文件操作

- **access(path[, mode])** - 检查文件/目录的可访问性
- **appendFile(path, data[, options])** - 向文件追加内容
- **copyFile(src, dest[, mode])** - 复制文件
- **readFile(path[, options])** - 读取文件内容
- **writeFile(path, data[, options])** - 写入文件内容
- **unlink(path)** - 删除文件
- **rename(oldPath, newPath)** - 重命名/移动文件
- **truncate(path[, len])** - 截断文件
- **stat(path[, options])** - 获取文件状态信息
- **lstat(path[, options])** - 获取链接文件状态信息

### 目录操作

- **mkdir(path[, options])** - 创建目录
- **mkdtemp(prefix[, options])** - 创建临时目录
- **rmdir(path[, options])** - 删除目录
- **rm(path[, options])** - 删除文件或目录（推荐替代rmdir）
- **readdir(path[, options])** - 读取目录内容
- **opendir(path[, options])** - 打开目录

### 权限和所有权

- **chmod(path, mode)** - 修改文件权限
- **chown(path, uid, gid)** - 修改文件所有者
- **lchmod(path, mode)** - 修改链接文件权限
- **lchown(path, uid, gid)** - 修改链接文件所有者

### 链接操作

- **link(existingPath, newPath)** - 创建硬链接
- **symlink(target, path[, type])** - 创建符号链接
- **readlink(path[, options])** - 读取符号链接
- **realpath(path[, options])** - 解析符号链接的真实路径

### 时间戳操作

- **utimes(path, atime, mtime)** - 修改文件访问和修改时间
- **lutimes(path, atime, mtime)** - 修改链接文件时间戳

### 文件监控

- **watch(filename[, options])** - 监控文件/目录变化
- **watchFile(filename[, options], listener)** - 监控文件变化

### 高级操作

- **open(path, flags[, mode])** - 打开文件，返回FileHandle

---

## FileHandle API

FileHandle 是通过 `fs.promises.open()` 返回的对象，提供了对打开文件的精细控制。

### 文件内容操作

- **read([options])** - 从文件读取数据
- **readFile([options])** - 读取整个文件
- **readv(buffers[, position])** - 向量化读取
- **write(buffer[, offset[, length[, position]]])** - 写入数据
- **writeFile(data[, options])** - 写入整个文件
- **appendFile(data[, options])** - 追加数据

### 文件管理

- **close()** - 关闭文件句柄
- **sync()** - 同步文件数据到存储设备
- **datasync()** - 同步文件数据（不包括元数据）
- **truncate([len])** - 截断文件

### 文件信息和权限

- **stat([options])** - 获取文件状态
- **chmod(mode)** - 修改文件权限
- **chown(uid, gid)** - 修改文件所有者
- **utimes(atime, mtime)** - 修改文件时间戳

---

## 同步 vs 异步 vs Promise

```javascript
// 同步方式 (阻塞)
const fs = require("fs");
try {
  const data = fs.readFileSync("file.txt", "utf8");
  console.log(data);
} catch (err) {
  console.error(err);
}

// 回调方式 (异步)
fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Promise方式 (推荐)
const fs = require("fs").promises;
try {
  const data = await fs.readFile("file.txt", "utf8");
  console.log(data);
} catch (err) {
  console.error(err);
}
```

---

## 常用示例

### 1. 检查文件是否存在

```javascript
import { access, constants } from "fs/promises";

try {
  await access("file.txt", constants.F_OK);
  console.log("文件存在");
} catch {
  console.log("文件不存在");
}
```

### 2. 创建目录（递归）

```javascript
import { mkdir } from "fs/promises";

await mkdir("path/to/directory", { recursive: true });
```

### 3. 复制文件

```javascript
import { copyFile } from "fs/promises";

await copyFile("source.txt", "destination.txt");
```

### 4. 遍历目录

```javascript
import { readdir } from "fs/promises";

const files = await readdir("./", { withFileTypes: true });
for (const file of files) {
  console.log(`${file.name} - ${file.isDirectory() ? "DIR" : "FILE"}`);
}
```

### 5. 使用FileHandle

```javascript
import { open } from "fs/promises";

let filehandle;
try {
  filehandle = await open("file.txt", "r");
  const data = await filehandle.readFile("utf8");
  console.log(data);
} finally {
  await filehandle?.close();
}
```

---

## 最佳实践

### 1. 使用 fs.promises

- 优先使用 Promise 版本的 API
- 更好的错误处理和代码可读性
- 避免回调地狱

### 2. 错误处理

```javascript
try {
  await fs.readFile("file.txt");
} catch (error) {
  if (error.code === "ENOENT") {
    console.log("文件不存在");
  } else {
    throw error;
  }
}
```

### 3. 资源清理

```javascript
// 使用 FileHandle 时确保关闭
const filehandle = await fs.open("file.txt");
try {
  // 操作文件
} finally {
  await filehandle.close();
}
```

### 4. 性能考虑

- 对于大文件，使用流(stream)而不是一次性读取
- 批量操作时考虑并发控制
- 使用适当的缓冲区大小

### 5. 安全性

- 验证文件路径，防止路径遍历攻击
- 检查文件权限
- 使用 `path.resolve()` 处理相对路径

### 6. 避免 TOCTOU 问题

TOCTOU（Time-of-Check to Time-of-Use）是指在检查文件状态和使用文件之间的时间窗口内，文件状态可能发生变化的安全问题。

#### 问题示例

```javascript
// ❌ 危险的做法 - 存在 TOCTOU 问题
import { access, readFile, constants } from "fs/promises";

try {
  // 检查文件是否存在且可读
  await access("sensitive.txt", constants.R_OK);

  // 在这个时间窗口内，文件可能被删除、修改权限或替换
  // 攻击者可能利用这个窗口进行恶意操作

  const data = await readFile("sensitive.txt", "utf8"); // 可能失败或读取到不同的内容
  console.log(data);
} catch (error) {
  console.error("操作失败:", error.message);
}
```

#### 解决方案

```javascript
// ✅ 安全的做法 - 直接尝试操作，处理错误
import { readFile } from "fs/promises";

try {
  // 直接尝试读取文件，避免单独的检查步骤
  const data = await readFile("sensitive.txt", "utf8");
  console.log(data);
} catch (error) {
  if (error.code === "ENOENT") {
    console.log("文件不存在");
  } else if (error.code === "EACCES") {
    console.log("权限不足");
  } else {
    console.error("读取失败:", error.message);
  }
}

// ✅ 使用 FileHandle 确保原子操作
import { open } from "fs/promises";

let filehandle;
try {
  // open() 操作是原子的，要么成功打开要么失败
  filehandle = await open("sensitive.txt", "r");

  // 一旦成功打开，就持有了文件的引用
  // 即使文件在文件系统中被删除，我们仍可以操作这个句柄
  const data = await filehandle.readFile("utf8");
  console.log(data);
} catch (error) {
  console.error("操作失败:", error.message);
} finally {
  await filehandle?.close();
}

// ✅ 安全的文件创建（避免覆盖现有文件）
import { writeFile } from "fs/promises";

try {
  // 使用 'wx' 标志确保只在文件不存在时创建
  await writeFile("newfile.txt", "content", { flag: "wx" });
  console.log("文件创建成功");
} catch (error) {
  if (error.code === "EEXIST") {
    console.log("文件已存在，拒绝覆盖");
  } else {
    console.error("创建失败:", error.message);
  }
}
```

#### TOCTOU 防护原则

1. **原子操作优先**: 使用能够原子性完成检查和操作的API
2. **直接尝试**: 直接执行所需操作，通过错误处理来应对问题
3. **使用合适的标志**: 利用文件操作标志（如 'wx', 'ax'）来确保操作的安全性
4. **持有资源**: 使用FileHandle在整个操作期间持有文件引用

---

## 常见错误码

- **ENOENT**: 文件或目录不存在
- **EACCES**: 权限不足
- **EEXIST**: 文件已存在
- **EISDIR**: 期望文件但是目录
- **ENOTDIR**: 期望目录但是文件
- **EMFILE**: 打开文件过多
- **EBUSY**: 资源忙碌或被锁定
- **EPERM**: 操作不被允许
- **ELOOP**: 符号链接层数过多

## 附录：文件操作标志

了解这些标志有助于进行安全的文件操作：

### 读取标志

- **'r'**: 只读模式
- **'r+'**: 读写模式

### 写入标志

- **'w'**: 写入模式（截断文件）
- **'w+'**: 读写模式（截断文件）
- **'wx'**: 排他写入（文件必须不存在）
- **'wx+'**: 排他读写（文件必须不存在）

### 追加标志

- **'a'**: 追加模式
- **'a+'**: 读取追加模式
- **'ax'**: 排他追加（文件必须不存在）
- **'ax+'**: 排他读取追加（文件必须不存在）

这些标志中的 'x' 后缀特别有助于防止TOCTOU问题，确保操作的原子性。
