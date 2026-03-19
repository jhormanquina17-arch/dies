/*1. Verificar fila de Sudoku
Cree una función llamada verificarFila que reciba un arreglo con 9 números.
Ejemplo:
[5,3,4,6,7,8,9,1,2]
La función debe:
Recorrer el arreglo usando forEach.
Verificar si hay números repetidos.*/
let fila=[5,3,4,6,7,8,9,1,2];
let repetidos=false;
fila.forEach(function(num,i){
    for (let y=i+1; y<fila.length; y++){
    if(num ===fila[y]){
        console.log("true");
        
    }   else{
  
   console.log("false");
   
    
}
}
    
   
});


   
    

