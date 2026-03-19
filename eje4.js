/*4. Calcular valor total de inventario
Cree una función llamada valorInventario que reciba un arreglo de productos.
Ejemplo:
[
{nombre:"Laptop", precio:2000, stock:5},
{nombre:"Mouse", precio:50, stock:10}
]
La función debe:
Recorrer los productos con forEach.
Calcular el valor total del inventario.*/
let inv = [
    {nombre:"Laptop", precio:8000, stock:954},
    {nombre:"Mouse", precio:500, stock:610}
];

let resultado = valorInventario(inv);
function valorInventario(productos) {
    let total = 0;
    productos.forEach(function(pro) {
        total =total + pro.precio * pro.stock;
    });

    return total;
}



console.log(resultado); 