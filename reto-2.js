console.log(`///////// RETO 2 //////////`)

let fila = ["Ana", "Beto", "Carla"];
console.log(fila);

fila.push("Diego");
console.log(fila);

fila.unshift("Eva");
console.log(fila);

fila.shift(0);
console.log(fila);

fila.pop(fila.length - 1);
console.log(fila);

fila.splice(1, 1);
console.log(fila);


//no me sentia comodo con solo sacar la posicion del medio a mano, 
//entonces mejor lo calculo con math floor y el largo del arreglo


let mitad = Math.floor(fila.length / 2);
fila.splice(mitad, 1);
console.log(fila);

