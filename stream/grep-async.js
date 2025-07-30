async function grep(source, destination, pattern, encoding = "utf8") {
  source.setEncoding(encoding);
  destination.on("error", () => process.exit());

  let incompleteLine = "";
  for await (let chunk of source) {
    let lines = (incompleteLine + chunk).split(/\n|\r\n/);
    incompleteLine = lines.pop();
    for (const line of lines) {
      if (pattern.test(line)) {
        destination.write(line + "\n", encoding);
      }
    }
  }
  if (pattern.test(incompleteLine)) {
    destination.write(incompleteLine + "\n");
  }
}

const pattern = new RegExp(process.argv[2]);
grep(process.stdin, process.stdout, pattern).catch((e) => {
  console.error(e);
  process.exit();
});
