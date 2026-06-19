console.log(`///////// RETO 7 //////////`)

let ventas = [3000, 5500, 1200, 8000];

let total = 0

console.log("//con for")

for (let i = 0; i < ventas.length; i++) {
    total += ventas[i]
}

console.log(`Total: ${total}`)

let promedio = total / ventas.length

console.log(`Promedio: ${promedio}`)

console.log("//con reduce")

let totalReduce = ventas.reduce((acum, v) => acum + v, 0)
console.log(`Total: ${totalReduce}`)

let promedioReduce = totalReduce / ventas.length

console.log(`Promedio: ${promedioReduce}`)

