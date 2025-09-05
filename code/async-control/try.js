function mightThrow() {
  if (Math.random() < 0.5) {
    throw new Error("Random error occurred");
  }
  return "Success!";
}

Promise.try(mightThrow)
  .then((result) => {
    console.log("Result:", result);
  })
  .catch((error) => {
    console.error("Error:", error);
  });
