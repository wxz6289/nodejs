# nuxt

## 创建项目

```bash
pnpm dlx nuxi init <project-name>
```

`.npmrc`配置
[pnpm的node_modules配置选项](https://pnpm.io/zh/blog/2020/10/17/node-modules-configuration-options-with-pnpm)

```js
shamefully-hoist=true //将所有内容提升到node_modules的根目录
```

## 自动导入

1. nuxt
2. vue
3. 目录 components/composables/utils
4. Explicit

关闭自动导入 imports.autoImport设置为 false

Nuxt使用Vue作为前端框架，并添加了组件自动导入和基于文件的路由等特性。

useRoute() 获取路径参数

路由中间件

数据获取

1. useFetch() => useAyncData(url, () => $fetch(url))
2. useLazyFetch()
3. useAsyncData()
4. useLazyAsyncData() 不会阻塞导航,需要处理没有值的情况

配置选项

- baseUrl
- pick 从响应体中挑取所需字段数据

返回参数

- data
- error
- pending
- refresh 默认情况下，refresh() 将取消任何挂起的请求;它们的结果不会更新数据或挂起状态。可以设置refresh({ dedupe: true })来防止这种行为。

获取客户端请求头信息
useRequestHeaders(['cookie'])

状态管理
useState()

不要在`<script setup>`或setup()函数之外定义const state = ref()
用 const useX = () => useState('x')代替

错误处理

- vue组件的生命周期钩子onErrorCaptured
- Nuxt提供了一个vue:error钩子
- vueApp.config.errorHandler提供全局处理程序
- <NuxtErrorBoundary>组件

辅助函数

- useError()
- createError()
- showError()
- clearError()

使用vueuse

```bash
pnpm i -D @vueuse/nuxt @vueuse/core
```
