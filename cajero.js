const prompt = require('prompt-sync')();

let num1 = Number(prompt("ingrese su numero: "));
let num2 =  Number(prompt("ingrese el segundo numero: "));
let resultado = num1 + num2;

console.log(resultado)
//-----------------------

let signo = prompt("ingrese su operacion: ") 
if (signo === "+") {
    console.log("su resultado es", num1 + num2)
}else if (signo === "-") {
    console.log("su resultado es", num1 - num2)
}else if (signo === "*") {
    console.log("su resultado es", num1 * num2)
}else if (signo === "/") {
    console.log("su resultado es", num1 / num2)
} else {console.log("ingrese un simbolo valido")}

//-----------------

let activo = true;

while (activo === true) {
    let num1 = Number(prompt("ingrese su numero: "));
    let num2 =  Number(prompt("ingrese el segundo numero: "));
    let signo = prompt("ingrese su operacion: ") 

    if (signo === "+") {
    console.log("su resultado es", num1 + num2)
    }else if (signo === "-") {
    console.log("su resultado es", num1 - num2)
    }else if (signo === "*") {
    console.log("su resultado es", num1 * num2)
    }else if (signo === "/") {
    console.log("su resultado es", num1 / num2)
    } else {console.log("ingrese un simbolo valido")}

    let estado = prompt("¿deseas empezar de nuevo? ingrese si/no: ")

    if (estado === "si") {
        let activo = true
    }
    if (estado === "no") {
        activo = false
        console.log("finalizado");
    }
}