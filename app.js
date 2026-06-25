// Función normal
function saludar(nombre) {
    return "Hola " + nombre;
}

console.log(saludar("Carlos"));


// Función flecha
const saludarFlecha = (nombre) => {
    return "Hola " + nombre;
};

console.log(saludarFlecha("Carlos"));


// Ejercicio FizzBuzz
function fizzBuzz(n) {
    for (let i = 1; i <= n; i++) {

        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }
    }
}

// Ejecutar la función
fizzBuzz(30);