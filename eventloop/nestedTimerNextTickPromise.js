//timer
setTimeout(() => {
  console.log("timer-1");
});
setTimeout(() => {
  console.log("timer-2");

  process.nextTick(() => {
    console.log("i am  nested timer nextTick");
  });
});

setTimeout(() => {
  console.log("timer-3");
});
//nexttick
process.nextTick(() => {
  console.log("i am nextTick-1");
});
process.nextTick(() => {
  console.log("i am nextTick-2");
  process.nextTick(() => {
    console.log("i am nested nexttick nextTick");
  });
});
process.nextTick(() => {
  console.log("i am nextTick-3");
});

//promise
Promise.resolve().then(() => {
  console.log("promise 1");
});

Promise.resolve().then(() => {
  console.log("promise 2");

  process.nextTick(() => {
    console.log("i am nested promise nextTick");
  });
});

Promise.resolve().then(() => {
  console.log("promise 3");
});
