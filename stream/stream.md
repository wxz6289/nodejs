# 流

流的特点：

1. 实时处理数据，无需缓存所有数据 空间/时间效率
2. 可组合
3. 简洁优雅高效
4. 可以处理大文件，内存占用低

分类：

1. Readable
2. Writeable
3. Duplex
4. Transform

Node.js API 创建的所有流都只对字符串、<Buffer>、 <TypedArray>和<DataView>对象进行操作：

- Strings和Buffers是流中最常用的类型。
- TypedArray和DataView允许处理具有 Int32Array或 等类型的二进制数据Uint8Array。当将 TypedArray 或 DataView 写入流时，Node.js 会处理原始字节。然而，流实现可以处理其他类型的 JavaScript 值（除了null，它在流中起着特殊作用）。这样的流被认为是以“对象模式”运行的。objectMode流实例在创建时会使用该选项切换到对象模式。尝试将现有流切换到对象模式是不安全的。
  流支持的操作模式

1. 二进制模式 以块的形式存在如缓存和字符串
2. 对象模式 在流对象调用 setEncoding(encode)

流对象模式采用暂停模式，启用流动模式需要注册`data`事件,或明确调用`resume()`方法，对于进入流动模式的流对象，若暂时不想让它触发`data`事件，可以调用`pause()`方法，让流对象把获取的数据存到缓冲区，回到暂停模式。

pipeline(streams[,options])
pipeline(streams[, ...transforms], destination[, options])

## Writeable

- writable.write(chunk[, encoding][, callback])：向流中写入数据块chunk，encoding参数表示数据块的编码格式，默认是'utf8'，callback参数表示数据块写入完成后的回调函数。返回false时，表示写入缓冲区已满，不能继续写入数据了，需要等到'drain'事件触发后才能继续写入数据。方法的callback参数会在数据被完全写入到底层系统后调用。
- writable.end([chunk][, encoding][, callback])：表示不再有数据写入流了，end()方法可以接收一个chunk参数，表示在结束前写入的最后一块数据，encoding参数表示数据块的编码格式，默认是'utf8'，callback参数表示数据块写入完成后的回调函数。
- end()方法表示不再有数据写入流了，end()方法可以接收一个chunk参数，表示在结束前写入的最后一块数据。
- cork()方法会强制将所有写入的数据块存储在内存中，直到调用uncork()方法才会将数据一次性写入到底层系统中。cork()和uncork()方法可以成对使用，也可以多次调用cork()方法，然后调用一次uncork()方法，这样会将所有数据一次性写入到底层系统中。
- setDefaultEncoding()方法可以设置write()方法的默认编码格式，默认是'utf8'。
  event:
- 'drain'
- 'finish'
- 'pipe'
- 'unpipe'
- 'error'
- 'close'
