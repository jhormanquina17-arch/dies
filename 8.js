/*8. Total de páginas de biblioteca
Cree una función llamada totalPaginas que reciba un objeto biblioteca.
Ejemplo:
{
nombre:"Biblioteca",
libros:[
{titulo:"JavaScript", paginas:300},
{titulo:"Python", paginas:250}
]
}
La función debe:
Recorrer los libros con forEach.
Calcular el total de páginas.
 */
let biblioteca = {
    nombre: "Biblioteca",
    libros: [
        {titulo:"JavaScript", paginas:300},
        {titulo:"Python", paginas:250}
    ]
};
let resultado = totalPaginas(biblioteca);
function totalPaginas(biblioteca) {
    let total = 0;
    biblioteca.libros.forEach(function(libro) {
        total =total+ libro.paginas;
    });

    return total;
}
console.log(resultado); 