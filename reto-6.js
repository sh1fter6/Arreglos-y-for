console.log(`///////// RETO 6 //////////`)

let usuarios = ["ana_22", "beto_99", "carla_07"];

console.log(usuarios.includes("beto_99"))
console.log(usuarios.indexOf("carla_07"))

for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].includes("_0")) {
        console.log(`Usuario encontrado!!: ${usuarios[i]}`)
        break;
    }
}

