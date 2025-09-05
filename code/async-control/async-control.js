function final(someInput, callback) {
  callback(`${someInput} and terminated by executing callback`);
}

function middleware(someInput, callback) {
  final(`${someInput} touched by middleware`, callback);
}

function initiate() {
  const someInput = "async-control";
  middleware(someInput, (result) => {
    console.log(result);
  });
}

initiate();
