/*2. Sumar matriz
Cree una función llamada sumarMatriz que reciba una matriz.
Ejemplo:
[
[1,2,3],
[4,5,6],
[7,8,9]
]
La función debe:
Recorrer la matriz con for.
Calcular la suma total de todos los números.
Retornar el resultado.*/

let suma=0;
let sumarMatriz=[
    [1,3,2,3],[6,5,7,5],[3,2,1,1]
]
for(let i=0; i<sumarMatriz.length; i++){
for(let j=0; j<sumarMatriz[i].length; j++){
    suma=suma+ sumarMatriz[i][j];
}

}

   console.log("el total es :",suma);

return suma;