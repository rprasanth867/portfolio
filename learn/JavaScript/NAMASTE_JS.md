## How JS works
- Javascript is **synchronous and single-threaded langauge**
- It is **loosely (weakely) type** language. It doesn't attach its variables to any specific data type
- Everything in Javascript happens inside an **Execution Context**
- **Execution Context** is like a big box or container where JS code is executed
- Initial **Global Execution Context (GEC)** is created in **Call Stack (Execution Context Stack)**. 
- It has 2 components -- Memory & Code

![Execution Context](../assets/gec.excalidraw.png)




### How JS executes this code
```javascript
var n = 2;
function square(num) {
    var ans = num * num;
    return num;
}
var squre2 = square(n);
var squre4 = square(4);
```

- JS executes the code in 2 phases
  - Memory creation phase
  - Code execution phase

**Memory creation phase**
- JS allocate the memory to all variables before it starts execution
- Initial value is **undefined** to all variables
- In case of function,it stores the complete function code

**Code execution phase**
- It executes the code line by line
- If it encouters a value of variable, it replaces **undefined** with its value
- When function invokation, 
  - it creates **new execution context** which will sit in top of current EC in **call stack**.
  - Again, 2 phases will happen for nested execution context too.
  - In memory creation phase, it also maintain its **lexical environment of its parent** in memory.
  - function parameters also be considered as variables
  - When `return` is encoutered, it tells JS to stop the execution and hand over control to execution context where it is invoked
- When whole code is executed, **GEC** will be removed from **call stack**. 




## Function names
```javascript
// Function statement / function declaration
function a() {  
    console.log("This is function a");
}

// Function expression
var b = function () {
    console.log("This is function b");
}

// Anonymous function  
// A function without a name is called "Anonymous function"


// Named function expression
var c = function xyz() {
    console.log("This is function xyz");
    xyz();
}

// Arrow function
var d = () => {
    console.log("This is arrow function");
}

// callback function
function e(func) {
    func();
}
e(function (){});
```




## Hoisting
- In the memory creation phase, JS allocate memory to the variables and its values are undefined initially. This is called hoisting
- If logs the variable even before its initialzation, it prints `undefined`
- For functions, it stores complete function code during hoisting
- For arrow functions, JS treats them as normal variables not like functions
- In case of function expression, it treats as variables



### Undefined vs not defined
- `undefined` is a placeholder to a variable with no value. It allocates memory before its initialization. In the phase of memory creation, all variables will have `undefined` as inital value.
- **Not defined** is an Reference error. The variable itself doesn't exist


### `window` object
- It is global object which is created alogn with GEC
- It is created in the v8 engine (any other engine) inside browser
- In case of node.js, it is known as `global`
- `globalThis` is standard javascript keyword that automatically points to `global` in Node.js and `window` in browsers



### Scopes
- `global`
  - It is created alogn with **GEC**
  - In **GEC**,  All `var`and `function` are stored inside `global` scope
- `script`
  -  In **GEC**,  The variables that are declared with `let` and `const`are stored insdie `script` scope
- `local`
  - All variables that are declared inside a function are stored inside `local` scope
- `block`
  - It is used to group the statements. JS consider it as a single statement`
  - `let` & `const`variables that are declared in a block stored inside `block` scope
  - `var` variables  that are declared in a block sits in `global` or `local` scope



### Scope chain
- In the code execution phase, when JS encouters a variable, it checks in its scope (**EC**). 
- It is not found, it checks in its **lexical environment**.
- It continues up to **global scope**.


### Temporal Dead Zone && `let` vs `const` vs `var`
- All variables are hoisted before the start of execution. But `let` and `const` variables are hoisted in different manner.
- `let` and `const` variables are hoisted but cannot be accessable until its declaration line is executed
- It sits in **Temporal Dead Zone**
- It gives an **ReferenceError "Cannot access `a`before initialization"**
- `let` and `const` variables are stored in `script` space  (not in global space). These intial values are also `undefined`.



### Shadowing
- Declaring a variable with same name that is declared in its parent lexical environment
- JS takes the value from nearest lexical environment.
- In case of `var` variables, it also modify its parent lexical environment value


### Closure
- A function bundled together with its **lexical environment**  forms a closure
- A function will remember its **lexical environment**
- Closure is formed only when it needs its **lexical environment**
- Closure only stores the data which are needed from its **lexical environment**



## Call, Apply & Bind
```javascript
const details1 = {
    firstName: "Prasanth",
    lastName: "Rudrakshula",
    city: "Bangalore",
    printDetails: function(param1, param2) {
        console.log(this.firstName + " " + this.lastName + " from " + this.city);
        console.log("Param1:", param1, ", Param2:", param2);
    }
};

const details2 = {
    firstName: "Sachin",
    lastName: "Tendulkar"
}

details1.printDetails("arg1", "arg2"); // Prasanth Rudrakshula from Bangalore

// call method (function borrowing)
// this inside a function refers to passed object
details1.printDetails.call(details2, "arg1", "arg2");       // Sachin Tendulkar from undefined


// apply method
// we should pass arguments in array list
details1.printDetails.apply(details2, ["arg1", "arg2"]);    // Sachin Tendulkar from undefined


// bind method
// it binds an object and returns the copy of the method
const printDetails2 = details1.printDetails.bind(details2, "arg1", "arg2");
printDetails2();    // Sachin Tendulkar from undefined
```



## `this` keyword
```javascript
// this in global space
console.log(this) // globalObject

// this inside a function
// if the value of this keyword is undefined or null,
// this keyword will be replaced with globalObject
// only in non strict mode 
function x() {
   console.log(this); // globalObject (this substitution)
}

// this in strict mode
"use strict";
function x2() {
       console.log(this); // undefined (no substitution)
}

// this value depends on how function is called (window)
"use strict";
x(); // undefined
window.x(); // globalObject


// this inside object's method
const obj = {
    a: 10,
    x: function() {
        console.log(this);  // obj
    }
}


// call, apply, bind methods
// pass an object that will be refered as this


// this inside arrow function
// this points to its enclosed lexical environment
const x3 = () => {
    console.log(this) // globalObject
}
const obj2 = {
    a: 10,
    x: function() {
        const y = () => {
            console.log(this);  // obj2        
        }
        y();
    }
}
```


## JS Engine (V8 focused)
- It is written in C++ to cnvert JS to machine code
- It uses JIT (Just in time) compilation
- JS is both intepreted and compiler language

![JS Engine](../assets/js-engine.png)


### How TurboFan compilation improves
**Function inlining**
```javascript
// Before
function square(n) {
    return n * n;
}

function calculate(n) {
    return square(n) + 10;
}

// After compilation
function calculate(n) {
    return n * n + 10;
}
```

**Dead code elimination**
```javascript
function calculate() {
    const a = 10;
    const b = 20;
    const unused = 100;

    return a + b;
}
```

**Constant folding**
```javascript
// Before
function calculate() {
    return 10 * 20 + 30;
}

// After
function calculate() {
    return 230;
}
```

**Common subexpression elimination**
```javascript
// Before
function calculate(a, b) {
    const x = a * b;
    const y = a * b;

    return x + y;
}

// After
function calculate(a, b) {
    const x = a * b;

    return x + x;
}
```

**Loop-invariant code motion**
```javascript
// Before
function calculate(arr) {
    let result = 0;

    for (let i = 0; i < arr.length; i++) {
        result += arr[i] * (10 * 20);
    }

    return result;
}

// After
function calculate(arr) {
    let result = 0;
    const multiplier = 200;

    for (let i = 0; i < arr.length; i++) {
        result += arr[i] * multiplier;
    }

    return result;
}
```




