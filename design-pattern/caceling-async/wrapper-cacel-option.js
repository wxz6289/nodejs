import { asyncRoutine } from "./asyncRoutine.js";
import { CancelError } from "./cancelError.js";

function createCancelable() {
  let isCanceled = false;

  function cancel() {
    isCanceled = true;
  }

  function cancelWrapper(fn, ...args) {
    if (isCanceled) {
      return Promise.reject(new CancelError());
    }
    return fn(...args);
  }

  return { cancel, cancelWrapper };
}

async function cancelable(cancelWrapper) {
  const resA = await cancelWrapper(asyncRoutine, "A");
  console.log(resA);
  const resB = await cancelWrapper(asyncRoutine, "B");
  console.log(resB);
  const resC = await cancelWrapper(asyncRoutine, "C");
  console.log(resC);
}

const { cancelWrapper, cancel } = createCancelable();

cancelable(cancelWrapper).catch((e) => {
  if (e instanceof CancelError) {
    console.log("Function canceled:", e);
  } else {
    console.error(e);
  }
});

setTimeout(() => {
  cancel();
}, 90);
