Descripción del juego:
Este juego es un proyecto donde el jugador controla un pez que se mueve siguiendo el puntero del mouse. El objetivo es sobrevivir y esquivar enemigos, o incluso comérselos dependiendo del tamaño de cada uno.

En el mundo del juego, distintos tipos de peces enemigos aparecen desde los costados del escenario y se mueven con trayectorias impredecibles. El jugador debe maniobrar con rapidez para evitar colisiones o para absorber a los peces que sean más pequeños.

Es un juego de habilidad, con controles intuitivos y animaciones fluidas.

Mecánica del juego:
1. El jugador (Player)
El personaje principal es un pez. El movimiento del pez sigue directamente la posición del mouse mediante un vector normalizado. La velocidad depende de la distancia al cursor, creando un movimiento suave y natural. El pez gira automáticamente hacia el lado al que se mueve gracias al cambio de la propiedad direccion.
No puede salir del canvas: existe un sistema de colisiones con los bordes que corrige la posición.

2. Enemigos (Enemy)
Cada enemigo tiene un sprite distinto seleccionado de un spritesheet. Se generan fuera de la pantalla, ya sea: 
- Desde la derecha moviéndose hacia la izquierda.
- Desde la izquierda moviéndose hacia la derecha.
Sus ángulos de entrada varían aleatoriamente. Pueden cambiar repentinamente de dirección y velocidad durante el juego. Cada enemigo tiene su propia hitbox y puede detectar colisiones.
Cómo jugar:
1. Presiona Jugar para comenzar.
2. Mueve el ratón:
El pez seguirá el cursor de manera suave y automática.
3. Evita chocar con peces más grandes.
4. Puedes comerte peces más pequeños (si la lógica del archivo principal lo permite).
5. Sobrevive el mayor tiempo posible mientras los enemigos aparecen de forma aleatoria.

- Controles:
🖱️ Mouse: controla todo el movimiento del jugador

--No hay botones adicionales--

Qué tecnologias usaron:
- HTML5.
- CSS3.
- JavaScript.
- Spritesheet con múltiples peces y estados.

Creditos y autores:
Desarrollador: Grecia Blanco Paz.
Proyecto realizado con la ayuda de un tutorial de YouTube.
Año: 2025