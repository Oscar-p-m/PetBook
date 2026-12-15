const express = require("express");
const app = express();

//Configuraciónn del puerto

app.set ("port", process.env.PORT || 8080);
app.set("json spaces", 2);

//Directorio rutas
app.use(require("./routes/rutas.js"));

//Inicio de servidor

app.listen(app.get("port"),function(){
    console.log(`Hola desde el puerto ${app.get("port")}`);
});