# Nestjs

- 模块性
- 可扩展性
- 依赖注入
- 类型安全
- 微服务
- Web应用
- 开箱即用
- 生态丰富

Consul 服务发现/服务配置/服务切换
HealthCheck Terminus

```zsh
npm i -g @nestjs/cli
nest new project-name
nest g controller cats
npm install -g npm-check
npm i npm-check-updates
```

NestFactory

platform-express
platform-fastify

控制器
@Controller()

路由
请求方法
@Get()
状态码
@HttpCode(code)

响应头
@Header(key, value)

重定向
@Redirect(url, code)

路由参数
@Param()

DTO 数据传输对象 建议使用class而非interface。
@Body()
ValidationPipe可以过滤掉方法处理程序不应接收的属性。

DAO 数据访问对象 实体类 ORM

查询参数
@Query(key)
在 Express 中，使用extended解析器，它允许使用丰富的查询对象。
在 Fastify 中，您可以使用以下querystringParser选项。

模块
组织代码
@Module({
imports,
providers, // 初始化
controllers,
exports
})

1. imports -> module -> providers + exports -> service
2. providers -> service

动态模块 延迟初始化, 条件加载

生命周期
请求 -> 中间件 -> 守卫 -> 拦截器 -> 管道 -> 控制器 -> 服务 -> 拦截器 -> 过滤器 -> 响应

@Injectable()

AOP 面向切面编程
扩展功能方便，不影响业务逻辑
逻辑集中管理
更有利于代码复用

IOC/DI 控制反转/依赖注入
借助第三方实现具有依赖关系的对象之间的解藕。

lazydocker
docker-compose

架构设计

模块间交互和协作。

- 需求不明确
- 过度设计
- 技术过旧(太新)
- 脱离实践

系统架构
软件架构
数据架构
网络架构
安全架构

设计模式

- 层次架构模式
- 数据流型架构模式
- 模块型架构模式
- 事件驱动型架构模式
- 服务型架构模式
- 分布式系统架构模式
- 用户界面设计模式

设计工具

- UML
- 建模工具
- 设计工具
- 数据设计
- 需求管理
- 原型工具

架构设计验证
架构评审
制作模拟和原型
