// variables de sesión
let username = 'Anonymous';
let userColorValue = '#000000'; 
let dibujosExternos = [];
let lastMouseX = 0;
let lastMouseY = 0;
let isDrawing = false;
let x = 0;
let y = 0;


// Enviar dibujos al servidor
async function enviarDibujos() {
    try {
        const res = await fetch( 'http://localhost:4000/dibujar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                x: x , 
                y: y , 
                color: userColorValue , 
                username: username 
            })
        });
    } catch (error) {
        console.error('Error al enviar dibujos:', error);
    }
}

// Obtener dibujos del servidor
async function obtenerDibujos() {
    try {
        const res = await fetch( 'http://localhost:4000/dibujos', {
            credentials: 'include'
        });
        dibujosExternos = await res.json();
    } catch (error) {
        console.error('Error al obtener dibujos:', error);
    }
}

// Actualizar dibujos
setInterval( obtenerDibujos, 1000 );

// Dibujar lo obtenido
function drawDibujos() {
    dibujosExternos.forEach( punto => {
        fill( punto.color );
        noStroke();
        ellipse( punto.x , punto.y , 20 , 20 );
    });
}

// Obtener sesión del servidor
async function getSession() {
    try {
        // Intentar obtener una sesión existente
        let res = await fetch( 'http://localhost:4000/usuarios', {
            method: 'GET',
            credentials: 'include'
        });

        let data = await res.json();
        
        // Si no hay sesión, crear una nueva
        if (!data.username || data.username === 'Anonymous') {
            res = await fetch( 'http://localhost:4000/usuarios', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({ username })
            });
            data = await res.json();
        }

        username = data.username || 'Anonymous';
        userColorValue = data.color || '#000000';
    } catch (error) {
        console.error('Error al obtener la sesión:', error);
    }
}

// Configuración inicial del tablero
function setup() {
    createCanvas( 640 , 640 );
    background( 255 );
    getSession(); // Inicializar sesión al cargar
}

// Funcion para dibujar el tablero
function draw() {   
    // Dibujar los puntos de otros usuarios
    drawDibujos();
    
    // Dibujar puntos locales cuando se presiona el mouse
    if ( mouseIsPressed ) {
        fill( userColorValue );
        noStroke();
        ellipse( mouseX , mouseY , 20 , 20 );
        
        // Enviar las coordenadas al servidor
        x = mouseX;
        y = mouseY;
        enviarDibujos();
        
    } else {
        isDrawing = false;
    }
}

// Función para limpiar el tablero
async function limpiarTablero() {
    try {
        // Limpiar el canvas local
        background( 255 );
        
        // Limpiar el servidor
        const res = await fetch( 'http://localhost:4000/limpiar', {
            method: 'POST',
            credentials: 'include'
        });
        
        if (res.ok) {
            // Limpiar también el array local
            dibujosExternos = [];
        }
    } catch (error) {
        console.error('Error al limpiar el tablero:', error);
    }
}

// Boton para limpiar el tablero
document.getElementById('clearBtn').onclick = limpiarTablero;
