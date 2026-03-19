/*3. Buscar número en matriz
Cree una función llamada buscarNumero que reciba:
una matriz
un número a buscar
La función debe:
Recorrer la matriz.
Mostrar en consola la fila y columna donde se encuentra el número.*/
 let Matriz=[
    [12,32,2,3],[6,25,7,5],[32,2,13,1]
];
function buscarNumero(matriz, numero) {

    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {

            if (matriz[i][j] === numero) {
                console.log("esta en la fila numero :", i, "columna:", j);
                return;
            }
        }
    }
}

buscarNumero(Matriz,13)

