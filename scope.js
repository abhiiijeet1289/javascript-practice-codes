var global_x = 10; //global variable
console.log("outside of function global variablr:- ", global_x);

function demo() {
    var local_demo_x = 20;
    console.log("Inside of function global variablr:- ", global_x);
    console.log("Inside of function- function variable:-", local_demo_x);
}

demo()

// console.log("Outside of function function variable:-", local_demo_x);