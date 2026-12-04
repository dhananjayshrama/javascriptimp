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