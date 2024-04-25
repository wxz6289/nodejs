import fetch from "node-fetch";

async function request() {
  const req = await fetch("http://localhost:4000/data", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": `nodejs/${process.version}`,
      Accept: "application/json",
    },
    body: JSON.stringify({
      foo: "bar",
    }),
  });

  const payload = await req.json();
  return payload;
}

const res = await request();

// curl -d '{"foo": "bar"}' -X POST -H "Content-Type: application/json" http://localhost:4000/data

console.log("res:", res);
