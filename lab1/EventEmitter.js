 import {EventEmitter} from 'node:events';


const login = (name) => {
    console.log (`${name} logged in`);
};

const start =() => {
    console.log("System Starts");
};

const working = (name) => {
     console.log (`${name} add items to cart`);
};

const checkout = (name) => {
    console.log(`${name} logged out`);

};


const task = new EventEmitter();
task.once("greeting", start);
task.on("greeting",login)
task.on ("greeting",working);
task.on ("greeting", checkout);

task.once("exit",() => {
    console.log("shutting down")
});


task.emit("greeting","Ankit Nishad");
task.emit ("greeting","RK");

task.off("greeting",working);

task.emit ("greeting","Mohan");

task.emit("exit","manager");


