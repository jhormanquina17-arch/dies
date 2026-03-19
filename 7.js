/*7. Contar números pares en matriz
Cree una función llamada contarPares que reciba una matriz.
La función debe:
Recorrer la matriz.
Contar cuántos números pares existen.
Retornar la cantidad.*/
let num = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

let resultado = contarPares(num);
function contarPares(matriz) {

    let contador = 0;

    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {

            if (matriz[i][j] % 2 === 0) {
                contador++;
            }

        }
    }

    return contador;
}
console.log(resultado); 