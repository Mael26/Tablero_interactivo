// Debido a que se decició usar Node.JS para esta tarea se utilizará:

// - Express ->    Framework para construir el servidor
// - Cors ->       Para habilitar la comunicación entre el services y front
// - Nodemon ->    Para reiniciar el servidor automáticamente cuando se hacen cambios en el código
// - Path ->       Para manejar las rutas de la aplicación
const express = require( 'express' );
const cors = require( 'cors' );
const path = require( 'path' );

const PORT = 4000;

const app = express();

app.use( cors() );
app.use( express.json() );

app.get( '/status' , ( req , resp ) => {
    resp.json({
        status: `Greetings from Node.js ${new Date().toLocaleString()}`
    })
})


app.get( '/tablero' , ( req , resp ) => {
    resp.sendFile( path.join( __dirname , 'tablero.html' ) );
});

app.listen(PORT, () => {
    console.log( `Server is running on port ${PORT}` );
});