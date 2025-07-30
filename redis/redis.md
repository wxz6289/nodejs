# Redis

```bash
SET key value [EX seconds | PX milliseconds] [NX|XX] [KEEPTTL]
```

NX 不存在同名键时设置
XX 存在同名键时设置
KEEPTTL 保留已存在同名键的ttl值

## 列表

rpush key element
lpush key element
rpop key element
lpop key element
llen key 获取列表长度
lindex key index 获取指定索引的项
lset key index element 设置指定位置的项
rpoplpush soucre dest 移动元素到列表开头 dest.unshift(source.pop())
lrange key start stop 获取指定范围的列表项
lpop key element 获取符合条件的第一项
rpop key element 获取符合条件的最后一项
ltrim key start stop 截取指定范围的项替换 arr = arr.slice(start, stop + 1)

## 集合

sadd key entry
scard key 查询集合大小
sismember key entry 查询是否拥有数据项
srem key entry 从集合中移除项
smembers key 列出集合中的项
smove src dest entry 在集合间移动项 s2.delete(entry) && s1.add(entry)
srandommember
spop
sscan 使用游标遍历集合

## 哈希表

所有属性都具有相同ttl

hset key filed value
hdel key filed
hexists key filed
hget key filed
hkeys key
hvals key
hincrby key filed value
hgetall key

## 有序集合

zadd key score memeber
zscard key
zrem key member
zscore key member
zincrby key score member
zrange key start stop [byscore|blex]
zrank key member
zrevrank key member
zrangebyscore key min max [withscores]
zremrangebyscore key max 删除分数范围内的成员

## 通用命令

del key
exists key
expire key seconds, expire key ms
ttl key, pttl key 获取过期时间
persist key 移除过期时间
type key 获取键的类型
rename key newKey 重命名键
keys pattern 获取符合模式的键的列表

## 服务器命令

dbsize 获取键的数量
flushdb 删除所有的键
info 获取服务器信息
monitor 列出正在运行的命令
bgsave, save 将数据存储到磁盘
quit 关闭链接
shutdown 关闭服务

## 其他

pubsub
geolocaltion
feohash
hyperloglog

## 复合命令

原子性
incr key
setnx key value
lpushx key value
rpoplpush src dest
getset key value

流水线操作不会使命名原子化

## 事务

一个命令的输出不能用作另外一个命令的输入，如构建rpoplpush这样的命令
在事务中不能执行其他类型的逻辑
multi
...
exec
