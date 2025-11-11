import dbClient from "./dbClient.js";    

class productos {

    async crearProducto(productos) {
        const colProductos = dbClient.db.collection('Productos');
        await colProductos.insertOne(productos);
    }     
    async getAll() {
        const colProductos = dbClient.db.collection('Productos');
        const productos = await colProductos.find({}).toArray();
        return productos;
    }       
}