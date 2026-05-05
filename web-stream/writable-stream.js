import { WritableStream } from "node:stream/web";
const stream = new WritableStream({
  write(chunk) {
    console.log(`Writing chunk: ${chunk}`);
  },
  close() {
    console.log("Stream closed");
  },
  abort(err) {
    console.error("Stream aborted", err);
  },
});

const { port1, port2 } = new MessageChannel();
port1.onmessage = ({ data }) => {
  data.getWriter().write("hello from worker");
};

port2.postMessage(stream, [stream]);

// const writer = stream.getWriter();
// writer.write('Hello, World!');
// writer.abort(new Error('Something went wrong'));
// writer.close();
