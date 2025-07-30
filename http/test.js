import { Agent, request } from "node:http";
const keepAliveAgent = new Agent({ keepAlive: true, keepAliveMsecs: 2000 });
// console.log(keepAliveAgent);
const name = keepAliveAgent.getName();
console.log(name);
console.log(keepAliveAgent.sockets);
console.log(keepAliveAgent.requests);
/* options.agent = keepAliveAgent;
request(options, onResponseCallback); */
