`--run`标志 运行指定命令
`--` 向命令传递参数
`--env-file=.env` 指定环境变量文件
`--env-file-if-exists=.env` 如果存在则使用环境变量文件

npm run 与其他任务执行器在功能上有所限制，专注于性能和简洁性，省略了运行pre或post等脚本的功能。

## REPL

点命令

- .help 显示帮助信息
- .exit 退出 REPL
- .clear 清除 REPL
- .load <file> 加载文件到 REPL
- .save <file> 保存 REPL 会话到文件
- .edit <file> 编辑文件
- .break 中断当前输入
