
setImmediate(() => {
  console.log("setImmediate 1");
  Promise.resolve().then(() => {console.log("Promise 1")})
})
setImmediate(() => {
  console.log("setImmediate 2");
})
setImmediate(() => {
  console.log("setImmediate 3");
  Promise.resolve().then(() => {console.log("Promise 2")})
});
