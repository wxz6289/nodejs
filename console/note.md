# console 模块

## 格式字符串

%s 字符串
%d 数字（整数或浮点数）
%i 整数
%f 浮点数
%j JSON
%o 对象的可展开视图
%O 对象的完整视图
%% 字面值百分号（不转换参数）

```js
console.log("Hello %s, you have %d new messages", "Alice", 5);
console.log("Object: %o", { name: "Alice", age: 30 });
console.log("JSON: %j", { name: "Alice", age: 30 });
console.clear(); // 清除控制台
console.count("label"); // 计数
console.countReset("label"); // 重置计数
console.time("label"); // 开始计时
console.timeEnd("label"); // 结束计时并打印时间
console.trace("label"); // 打印堆栈跟踪
```
