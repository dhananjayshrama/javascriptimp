// ===============================================
// JAVASCRIPT NOTES (simple language)
// Topics: Scope, Hoisting, this, call/apply/bind
// ===============================================


// ===============================================
// 1. SCOPE (where a variable can be used)
// ===============================================
// A function first looks for a variable inside itself.
// If not found, it looks in its parent function.
// If still not found, it looks in global.
// This is called the "scope chain".

function a() {
  c();                       // we can call c before it is written (hoisting)

  function c() {
    console.log(b);          // b is not in c, not in a, so JS finds it in global
  }
}

var b = 10;
a();                         // 10


// ===============================================
// 2. HOISTING
// ===============================================
// Before running the code, JS keeps memory ready for
// all variables and functions.
//
//  var            -> value is undefined at the start
//  function       -> the full function is saved, so you can call it early
//  arrow function -> it is a variable, so it is undefined at the start
//  let / const    -> cannot be used before the line (gives error)

// Normal function: works before it is written
getOm();                     // hosting works
function getOm() {
  console.log("hosting works");
}

// var: no error, but value is undefined
console.log(x);              // undefined
var x = 10;
console.log(x);              // 10

// Arrow function: gives error if called early
try {
  getName();                 // Error: getName is not a function
} catch (err) {
  console.log("Error:", err.message);
}

var getName = () => {
  console.log("danny");
};
getName();                   // danny (works now)

// let: cannot be used before the line
try {
  console.log(y);            // Error
} catch (err) {
  console.log("Error:", err.message);
}
let y = 5;


// ===============================================
// 3. this KEYWORD
// ===============================================
// "this" means "who is calling me?"

// (a) this in global space
//     Browser -> window
//     Node    -> {} (empty object)
console.log(this);

// (b) this inside a normal function
//     Non-strict mode -> global object (window)
//     Strict mode     -> undefined
function showThis() {
  console.log(this === globalThis);   // true
}
showThis();

function showThisStrict() {
  "use strict";
  console.log(this);                  // undefined
}
showThisStrict();

// (c) this inside an object method
//     "this" is the object itself
const obj = {
  a: 10,
  x: function () {
    console.log(this);                // { a: 10, x: [Function] }
    console.log(this.a);              // 10
  },
};
obj.x();

// (d) arrow function
//     It has no own "this". It uses "this" of the outside.
const obj2 = {
  name: "danny",
  show: function () {
    const arrow = () => console.log(this.name);   // danny
    arrow();
  },
};
obj2.show();


// ===============================================
// 4. call, apply, bind
// ===============================================
// They let us choose what "this" will be.
//
//  call  -> runs now, arguments one by one
//  apply -> runs now, arguments inside an array
//  bind  -> does not run now, gives a new function to run later

const student = {
  name: "danny",
  printName: function () {
    console.log(this.name);
  },
};
student.printName();                  // danny

const student1 = {
  name: "dhananjay",
};

// student1 has no printName, so we use the one from student
student.printName.call(student1);     // dhananjay

// call, apply, bind with arguments
function introduce(city, country) {
  console.log(this.name + " lives in " + city + ", " + country);
}

introduce.call(student, "Solapur", "India");      // arguments one by one
introduce.apply(student1, ["Pune", "India"]);     // arguments in array

const later = introduce.bind(student, "Mumbai", "India");
later();                                          // run when you want


// ===============================================
// 5. FUNCTION BORROWING
// ===============================================
// One object uses the function of another object with call.
// Write once, use for many objects.

const person1 = {
  firstName: "danny",
  lastName: "sharma",
  printFullName: function () {
    console.log(this.firstName + " " + this.lastName);
  },
};

const person2 = {
  firstName: "dhananjay",
  lastName: "sharma",
};

person1.printFullName();               // danny sharma
person1.printFullName.call(person2);   // dhananjay sharma


// ===============================================
// QUICK SUMMARY
// ===============================================
// Scope chain : local -> parent -> global
// Hoisting    : var = undefined, function = full, let/const = error
// this        : global -> window | function -> window (strict: undefined)
//               method -> the object | arrow -> outside this
// call/apply  : run now, choose "this"
// bind        : save for later, choose "this"
// ==============================================
//promise summary
 
// Small helper: waits for some milliseconds, then gives a value
function wait(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// ===============================================
// 1. WHAT IS A PROMISE?
// ===============================================
// A promise is a "result that will come later".
// Example: you order food. The food is not ready now,
// but the restaurant PROMISES to give it later.
//
// A promise has 3 states:
//   pending   -> still waiting
//   fulfilled -> success  (resolve was called)
//   rejected  -> failed   (reject was called)
// Once it is fulfilled or rejected, it can never change again.


// ===============================================
// 2. CREATING A PROMISE
// ===============================================
function orderFood(isOpen) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isOpen) {
        resolve("Pizza is ready");           // success
      } else {
        reject(new Error("Shop is closed")); // failure
      }
    }, 100);
  });
}


// ===============================================
// 3. USING A PROMISE: then, catch, finally
// ===============================================
//  .then(fn)    -> runs when promise is successful
//  .catch(fn)   -> runs when promise fails
//  .finally(fn) -> runs always (success or fail)

function demoThenCatch() {
  return orderFood(true)
    .then((result) => console.log("then:", result))        // Pizza is ready
    .finally(() => console.log("finally: always runs"))
    .then(() => orderFood(false))
    .catch((err) => console.log("catch:", err.message));   // Shop is closed
}


// ===============================================
// 4. PROMISE CHAINING
// ===============================================
// Whatever you RETURN from .then goes to the next .then.
// If you return a promise, the chain waits for it.

function demoChaining() {
  return wait(100, 5)
    .then((n) => {
      console.log("step 1 got:", n);   // 5
      return n * 2;                    // normal value
    })
    .then((n) => {
      console.log("step 2 got:", n);   // 10
      return wait(100, n + 1);         // returns a promise, so it waits
    })
    .then((n) => {
      console.log("step 3 got:", n);   // 11
    });
}


// ===============================================
// 5. ERROR HANDLING IN A CHAIN
// ===============================================
// If any step fails, JS skips the next .then steps
// and jumps directly to the nearest .catch

function demoErrorChain() {
  return Promise.resolve("start")
    .then((v) => {
      console.log("A:", v);            // start
      throw new Error("Something broke");
    })
    .then(() => console.log("B: this is skipped"))
    .catch((err) => {
      console.log("caught:", err.message);   // Something broke
      return "recovered";                    // chain continues after catch
    })
    .then((v) => console.log("C:", v));      // recovered
}


// ===============================================
// 6. ASYNC / AWAIT (easy way to write promises)
// ===============================================
//  async  -> function always returns a promise
//  await  -> waits for the promise, then gives the result
//  Use try/catch to handle errors

async function demoAsyncAwait() {
  try {
    const food = await orderFood(true);
    console.log("await got:", food);        // Pizza is ready

    const food2 = await orderFood(false);   // this fails
    console.log("never printed", food2);
  } catch (err) {
    console.log("try/catch got:", err.message);   // Shop is closed
  } finally {
    console.log("async finally");
  }
}


// ===============================================
// 7. PROMISE.ALL, ALLSETTLED, RACE, ANY
// ===============================================
//  Promise.all        -> waits for ALL to succeed. If one fails, all fail.
//  Promise.allSettled -> waits for ALL, never fails, gives each status.
//  Promise.race       -> first one to finish (success OR fail) wins.
//  Promise.any        -> first one to SUCCEED wins.

async function demoCombinators() {
  const p1 = wait(300, "slow");
  const p2 = wait(100, "fast");
  const p3 = wait(200, "medium");

  // all: runs together, so total time is about 300ms (not 600ms)
  const all = await Promise.all([p1, p2, p3]);
  console.log("all:", all);                   // [ 'slow', 'fast', 'medium' ]

  // allSettled: shows result of every promise
  const failing = Promise.reject(new Error("bad"));
  const settled = await Promise.allSettled([wait(50, "ok"), failing]);
  console.log("allSettled:", settled.map((r) => r.status));  // [ 'fulfilled', 'rejected' ]

  // race: fastest wins
  const raceWinner = await Promise.race([wait(300, "slow"), wait(100, "fast")]);
  console.log("race:", raceWinner);           // fast

  // any: first success wins (ignores failures)
  const anyWinner = await Promise.any([
    Promise.reject(new Error("fail 1")),
    wait(100, "success"),
  ]);
  console.log("any:", anyWinner);             // success

  // all fails if even one fails
  try {
    await Promise.all([wait(50, "ok"), Promise.reject(new Error("one failed"))]);
  } catch (err) {
    console.log("all failed:", err.message);  // one failed
  }
}


// ===============================================
// 8. ORDER OF EXECUTION (event loop)
// ===============================================
// 1st -> normal code (synchronous)
// 2nd -> promise callbacks (microtask queue)
// 3rd -> setTimeout callbacks (macrotask queue)
// Promises always run BEFORE setTimeout, even with 0 ms.

function demoOrder() {
  return new Promise((done) => {
    console.log("1. start");                                    // 1st
    setTimeout(() => {
      console.log("4. setTimeout");                             // last
      done();
    }, 0);
    Promise.resolve().then(() => console.log("3. promise"));    // before setTimeout
    console.log("2. end");                                      // 2nd
  });
}


// ===============================================
// RUN ALL DEMOS ONE BY ONE
// ===============================================
async function main() {
  console.log("----- 3. then / catch / finally -----");
  await demoThenCatch();

  console.log("\n----- 4. chaining -----");
  await demoChaining();

  console.log("\n----- 5. error in chain -----");
  await demoErrorChain();

  console.log("\n----- 6. async / await -----");
  await demoAsyncAwait();

  console.log("\n----- 7. all / allSettled / race / any -----");
  await demoCombinators();

  console.log("\n----- 8. order of execution -----");
  await demoOrder();
}

main();


// ===============================================
// QUICK SUMMARY
// ===============================================
// Promise states : pending -> fulfilled (resolve) or rejected (reject)
// then / catch   : handle success / handle error
// finally        : runs always
// Chaining       : return value goes to next .then
// async / await  : cleaner way, use try/catch for errors
// Promise.all    : all must succeed
// allSettled     : wait for all, get every status
// race           : first to finish wins
// any            : first success wins
// Order          : normal code -> promises -> setTimeout



// arrya  maping
 const a = [1,2,3,4,5];
 
 console.log(a);
 const b = a.map((item) => item * 2);
 console.log(b);

 const user = [
  { firstname: "danny", lastname: "sharma", age: 21 },
  { firstname: "mallika", lastname: "kamble", age: 20 },
  { firstname: "subod", lastname: "bhandari", age: 15 },
  { firstname: "yesh", lastname: "chavan", age: 20 },
];

const output = user.reduce(function (acc, curr) {
  if (acc[curr.age]) {
    acc[curr.age] = ++acc[curr.age];
  } else {
    acc[curr.age] = 1;
  }
  return acc;
}, {});

console.log(output);

// =====================================================
// DEBOUNCE
// Runs the function only AFTER events stop for `delay` ms.
// Every new call resets the timer.
// =====================================================
function debounce(fn, delay) {
  let timer; // stores the timer id between calls

  return function (...args) {
    clearTimeout(timer); // cancel the previous timer (reset)

    timer = setTimeout(() => {
      fn(...args); // run only if no new call came within `delay` ms
    }, delay);
  };
}

// =====================================================
// THROTTLE
// Runs the function at most ONCE every `limit` ms.
// Calls during the cooldown are ignored.
// =====================================================
function throttle(fn, limit) {
  let waiting = false; // true = in cooldown, ignore calls

  return function (...args) {
    if (waiting) return; // still cooling down, skip this call

    fn(...args);         // run immediately
    waiting = true;      // start cooldown

    setTimeout(() => {
      waiting = false;   // cooldown over, allow next call
    }, limit);
  };
}

// =====================================================
// DEMO
// =====================================================
const search = (text) => console.log("DEBOUNCE ran with:", text);
const scroll = (n) => console.log("THROTTLE ran with:", n);

const debouncedSearch = debounce(search, 500);
const throttledScroll = throttle(scroll, 200);

// --- Debounce test: 5 quick calls (every 100ms) ---
// Expected: runs only ONCE, 500ms after the last call, with "hello"
const words = ["h", "he", "hel", "hell", "hello"];
words.forEach((w, i) => {
  setTimeout(() => debouncedSearch(w), i * 100);
});

// --- Throttle test: a call every 50ms for 1 second ---
// Expected: runs about 5 times (once per 200ms), not 20
let count = 0;
const interval = setInterval(() => {
  count++;
  throttledScroll(count);
  if (count === 20) clearInterval(interval);
}, 50);



REACT   ======================================================
import { useState, useEffect } from "react";

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}