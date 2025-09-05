function asyncAvg(n, avgCb) {
  let sum = 0;

  function help(i, cb) {
    sum += i;
    if (i === n) {
      cb(sum);
      return;
    }
    setImmediate(() => help(i + 1, cb));
  }

  help(1, function (result) {
    avgCb(result / n);
  });
}

asyncAvg(1000000, function (avg) {
  console.log("Average:", avg);
});
