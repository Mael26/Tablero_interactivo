// Configuración inicial del tablero
function setup() {
    createCanvas( 640 , 640 );
    background( 255 );
}

// Funcion para dibujar el tablero
function draw() {
    if ( mouseIsPressed ) {
        fill( 0 );
        noStroke();
        ellipse( mouseX , mouseY , 20 , 20 );
    }
}

// Boton para limpiar el tablero
document.getElementById('clearBtn').onclick = () => {
    console.log('clearBtn');
    background( 255 );
}