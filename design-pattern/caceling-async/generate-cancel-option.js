import CancelError from "./cancelError.js";
import asyncRoutine from "./asyncRoutine.js";

function createAsyncCancelable(generatorFunction) {
  return function asyncCancelable(...args) {
    const generator = generatorFunction(...args);
    let isCanceled = false;

    function cancel() {
      isCanceled = true;
    }
    const promise = new Promise((resolve, reject) => {
      async function nextStep(prevResult) {
        if (isCanceled) {
          return reject(new CancelError());
        }
        if (prevResult.done) {
          return resolve(prevResult.value);
        }

        try {
          nextStep(generator.next(await prevResult.value));
        } catch (e) {
          try {
            nextStep(generator.throw(e));
          } catch (e2) {
            reject(e2);
          }
        }
      }

      nextStep({});
    });

    return { promise, cancel };
  };
}

function* task() {
  const resA = yield asyncRoutine("A");
  console.log(resA);
  const resB = yield asyncRoutine("B");
  console.log(resB);
  const resC = yield asyncRoutine("C");
  console.log(resC);
}

const cancelable = createAsyncCancelable(task);

const { promise, cancel } = cancelable();
promise.catch((e) => {
  if (e instanceof CancelError) {
    console.log("Function canceled");
  } else {
    console.error(e);
  }
});

setTimeout(() => {
  cancel();
}, 100);
