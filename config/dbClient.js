
import { MongoClient } from "mongodb";
import 'dotenv/config';

class dbClient {
    constructor() {
        this.client = new MongoClient(process.env.MONGO_URI);
        this.connectarBD();
    }

    async connectarBD() {
        try {
            await this.client.connect();
            this.db = this.client.db('ProductosDB'); 
            console.log("Conectado a ProductosDB");
        } catch (e) {
            console.error("Error conectando a MongoDB:", e);
        }
    }
}

export default new dbClient();
