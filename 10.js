/*/0. Transformar nombres a mayúsculas
Cree una función llamada nombresMayusculas que reciba un arreglo de objetos.
Ejemplo:
[
{nombre:"ana"},
{nombre:"luis"},
{nombre:"carlos"}
]
La función debe:
Usar map.
Retornar un nuevo arreglo con los nombres en mayúsculas.*/
let nom = [
    {nombre:"ana"},
    {nombre:"luis"},
    {nombre:"carlos"}
];
let resultado = nombresMayusculas(nom);
function nombresMayusculas(personas) {

    return personas.map(function(persona) {

        let nombre = persona.nombre;
        let nuevo = "";

        for (let i = 0; i < nombre.length; i++) {
            let letra = nombre[i];

          
            if (letra === "a") nuevo =nuevo+ "A";
            else if (letra === "b") nuevo =nuevo + "B";
            else if (letra === "c") nuevo =nuevo + "C";
            else if (letra === "n") nuevo =nuevo + "N";
            else if (letra === "i") nuevo =nuevo + "I";
            else if (letra === "u") nuevo =nuevo + "U";
            else if (letra === "l") nuevo =nuevo + "L";
            else if (letra === "r") nuevo =nuevo + "R";
            else if (letra === "o") nuevo =nuevo + "O";
            else if (letra === "s") nuevo =nuevo + "S";

            else nuevo = nuevo+ letra;
        }

        return { nombre: nuevo };
    });

}
console.log(resultado);