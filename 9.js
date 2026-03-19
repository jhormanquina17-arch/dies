 
/*9. Jugador con mayor puntaje
Cree una función llamada mejorJugador que reciba un arreglo de jugadores.
Ejemplo:
[
{nombre:"Carlos", puntos:[10,20,30]},
{nombre:"Maria", puntos:[15,25,10]}
]
La función debe:
Calcular el total de puntos de cada jugador.
Mostrar el jugador con mayor puntaje.*/
let jugadores = [
    {nombre:"Carlos", puntos:[10,20,30]},
    {nombre:"Maria", puntos:[15,25,10]}
];
function mejorJugador(jugadores) {

    let mejornombre = "";
    let mayorpuntaje = 0;

    jugadores.forEach(function(jugador) {

        let suma = 0;
        for (let i = 0; i < jugador.puntos.length; i++) {
            suma =suma+ jugador.puntos[i];
        }


        if (suma > mayorpuntaje) {
            mayorpuntaje = suma;
            mejornombre = jugador.nombre;
        }

    });

    console.log(mejornombre + " => " + mayorpuntaje);
}
mejorJugador(jugadores);