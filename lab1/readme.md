# EventLoop
JS is synchronous and single threaded bydefault

## There can be async behaviour
 - with BrowserAPI -
 setTimeout, set Interval,setImmediate,nextTick
 - with promises
- with event handlers

# PROMISE
- A function not executed immeditly but it must be executed after a while it has some status during the execution .
- At final, it may resolve.
- resolve() =>success
- reject => unsuccess

# Call Back Function
- The function that pass as arguments or the parameter to another function.


 🟢Modern javascript is divided into 2 catogery:
1. common js(cjs) => supports OOP => require
  - priority(nextTick ,Promis ,setImmediate/setTimeout)
2. modue js(mjs)=> follows modular operator => import
- priority (Promise , nextTick , setImmediate/setTimeout)