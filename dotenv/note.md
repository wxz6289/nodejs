# dotenv

```bash
p add @dotenvx/dotenvx
p add dotenv
p exec dotenvx run --env-file=.dev.env -- node dotenv/read-env.js
```

## 使用node自带的

```bash
# 直接运行
node --env-file=.dev.env dotenv/env.js
# 多个文件，后面的会覆盖前面的, 环境中的变量优先级最高
NAME=dk node --env-file=.env --env-file-if-exists=.prod.env dotenv/env.js
# 选择性读取
node --env-file-if-exists=.env --env-file-if-exists=.prod.env dotenv/env.js
```
