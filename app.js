import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import routesProductos from './routes/productos.js';

const app = express();
const PORT = process.env.PORT || 5101;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error('MONGO_URI no definida');
    process.exit(1);
}

app.use(express.json());
app.use('/productos', routesProductos);

mongoose.connect(MONGO_URI)
    .then(() => console.log("Conexión exitosa a la base de datos"))
    .catch(err => console.error("Error conectando a MongoDB:", err));

app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));
