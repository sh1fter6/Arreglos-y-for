console.log(`///////// RETO FINAL //////////`)

let nombres = ["Sora", "Kai", "Luna", "Max", "Nia"];
let puntajes = [120, 85, 200, 60, 150];

console.log(`Cantidad de jugadores: ${nombres.length}`);

for (let i = 0; i < nombres.length; i++) {
    console.log(`${nombres[i]}: ${puntajes[i]}`);
}

let puntajeTotal = puntajes.reduce((acum, v) => acum + v, 0)
console.log(`Puntaje Total: ${puntajeTotal}`)
let promedioPuntajes = puntajeTotal / nombres.length
console.log(`Promedio: ${promedioPuntajes}`)

console.log(Math.max(...puntajes));

let sobrePromedio = puntajes.filter(puntaje => puntaje > promedioPuntajes)
console.log(`Puntajes sobre el promedio: ${sobrePromedio}`)

console.log(`Puntajes ordenados de mayor a menor: ${puntajes.sort((a, b) => b - a)}`);

console.log(`Winner: ${nombres[puntajes.indexOf(Math.max(...puntajes))]}!!!!`);
