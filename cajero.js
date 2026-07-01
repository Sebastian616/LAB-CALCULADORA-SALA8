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

    let division = num1 / num2
    let suma = num1 + num2
    let resta = num1 - num2
    let multiplicacion = num1 * num2

    if (signo === "+") {
    console.log("su resultado es", suma)
    }else if (signo === "-") {
    console.log("su resultado es", resta)
    }else if (signo === "*") {
    console.log("su resultado es", multiplicacion)
    }else if (signo === "/") {
        if (num2 === 0) {
            console.log("no es posible realizar esta division")
        }else{
        console.log("su resultado es", division)
    }
    } else {console.log("ingrese un simbolo valido")}

    // punto extra si resultado es  = NaN vuelve a pedir datos, corregir
    /*if (division === NaN ||multiplicacion === NaN || suma === NaN|| resta === NaN ) {
        console.log("ingrese datos numericos")
        activo = true
    }*/

    let estado = prompt("¿deseas empezar de nuevo? ingrese si/no: ")

    if (estado === "si") {
        let activo = true
    }
    if (estado === "no") {
        activo = false
        console.log("finalizado");
        }
    }