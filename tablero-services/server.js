// Debido a que se decició usar Node.JS para esta tarea se utilizará:

// - Express ->    Framework para construir el servidor
// - Cors ->       Para habilitar la comunicación entre el services y front
// - Nodemon ->    Para reiniciar el servidor automáticamente cuando se hacen cambios en el código
// - Path ->       Para manejar las rutas de la aplicación
const express = require( 'express' );
const session = require( 'express-session' );
const cors = require( 'cors' );
const path = require( 'path' );

// Puerto del services
const PORT = 4000;

// Almacenar dibujos en memoria
const dibujos = [];

const app = express();

app.use( cors({
    origin: ['http://localhost:3000', 'http://localhost:4000'], // Permitir ambos puertos
    credentials: true
}));
app.use( express.json() );

// Endpoint de status
app.get( '/status' , ( req , resp ) => {
    resp.json({
        status: `Greetings from Node.js ${new Date().toLocaleString()}`
    })
})

// Se usa express-session para manejar las sesiones
app.use( session({
    secret: 'angry-frog',
    resave: false,
    saveUninitialized: true
}));

// Endpoint para obtener sesión actual
app.get('/usuarios', (req, res) => {
    if (req.session.username) {
        res.json({
            message: `Usuario ${req.session.username}`,
            color: req.session.color,
            username: req.session.username
        });
    } else {
        res.json({
            message: 'Usuario Anonymous',
            color: '#000000',
            username: 'Anonymous'
        });
    }
});

// Endpoint para crear/actualizar usuario
app.post('/usuarios', (req, res) => {
    const username = req.body.username || 'Anonymous';
    
    // Solo crear nueva sesión si no existe
    if (!req.session.username) {
        req.session.username = username;
        req.session.color = "#" + Math.floor(Math.random() * 16777215).toString(16);
    }

    res.json({
        message: `Usuario ${req.session.username}`,
        color: req.session.color,
        username: req.session.username
    });
});

// Endpoint para enviar dibujos
app.post( '/dibujar', ( req, res ) => {
    const {x , y , color , username } = req.body;
    
    // Agregar timestamp para evitar duplicados exactos
    const nuevoDibujo = { 
        x, 
        y, 
        color, 
        username,
    };
    
    dibujos.push(nuevoDibujo);

    res.json({ success: true, id: nuevoDibujo.id });
});

// Endpoint para obtener dibujos
app.get( '/dibujos', ( req, res ) => {
    res.json( dibujos );
});

// Endpoint para limpiar el tablero
app.post( '/limpiar', ( req, res ) => {
    dibujos.length = 0; // Limpiar todos los dibujos
    res.json({ success: true, message: 'Tablero limpiado' });
});


// Endpoint de tablero
app.get( '/tablero' , ( req , resp ) => {
    resp.sendFile( path.join( __dirname , '../tablero-front/tablero.html' ) );
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log( `Server is running on port ${PORT}` );
});