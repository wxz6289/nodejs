const tasks = [];
tasks.push((cb) => setTimeout(cb, 3000));
tasks.push((cb) => setTimeout(cb, 1000));
tasks.push((cb) => cb());

function runner(tasks) {
  let task;
  while ((task = tasks.unshift()) && typeof task == "function") {
    task();
  }
}
