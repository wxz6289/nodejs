# repl

读取-执行-打印-循环(Read-Eval-Print Loop, REPL)是交互式编程环境的一个简单实现。Node.js 提供了一个内置的 REPL 模块，可以让你在命令行中直接执行 JavaScript 代码。

```javascript
const repl = require("repl");

repl.start("> ");
```

## repl命令

- `.help` - 显示帮助信息
- `.break` - 退出多行输入模式,不执行 相当于按 `Ctrl+C`
- `.clear` - 清除当前输入
- `.exit` 或 `Ctrl+D` - 退出 REPL
- `.load <filename>` - 加载并执行指定文件中的代码
- `.save <filename>` - 将当前 REPL 会话保存到指定文件
- `.editor` - 进入多行编辑模式，按 `Ctrl+D`运行编写的代码
- `.mode <mode>` - 切换 REPL 的输入模式（如 `normal`, `sloppy`, `strict`）
