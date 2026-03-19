/*6. Promedio de notas de estudiantes
Cree una función llamada promedioEstudiantes que reciba un arreglo de estudiantes.
Ejemplo:
[
{nombre:"Ana", notas:[4,5,3]},
{nombre:"Luis", notas:[3,2,4]}
]
La función debe:
Calcular el promedio de cada estudiante.
Mostrar en consola:
Nombre - Promedio*/
let datos = [
    {nombre:"Ana", notas:[4,5,3]},
    {nombre:"Luis", notas:[3,2,4]}
];
function promedioEstudiantes(estudiantes) {

    estudiantes.forEach(function(estudiante) {
        let suma = 0;
        for (let i = 0; i < estudiante.notas.length; i++) {
            suma =suma+ estudiante.notas[i];
        }
        let promedio = suma / estudiante.notas.length;
        console.log(estudiante.nombre + " => " + promedio);
    });
}
promedioEstudiantes(datos);