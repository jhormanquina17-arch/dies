/*. Aumentar precios con IVA
Cree una función llamada calcularIVA que reciba un arreglo de precios.
Ejemplo:
[100,200,300]
La función debe:
Utilizar map.
Retornar un nuevo arreglo con el IVA agregado (19%).*/
let precios = [100, 200, 300];
let total = calcularIVA(precios);

function calcularIVA(precios) {

    return precios.map(function(precio) {
        return precio * 1.19;
    });

}


console.log(total); 