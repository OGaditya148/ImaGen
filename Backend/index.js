import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import connectDB from './database/mongo.js';
import postRoutes from './Routes/postRoutes.js';
import indexRoutes from './Routes/indexRoutes.js';
dotenv.config();
const app = express();
app.use(cors({origin:'http://localhost:5173'}));
app.use(express.json({limit:'50mb'}));
app.use('/api/v1/post',postRoutes);
app.use('/api/v1/Imagen',indexRoutes);

app.get('/',async(req,res)=>{
    res.send('Hello From ImaGen!..');
})
const startServer = async () => {
    try {
        // Await the connection
        await connectDB(process.env.MONGODB_URL);
        
        // Only start the server if DB connection succeeds
        app.listen(8080, () => 
            console.log('Server is started and running at http://localhost:8080')
        );
    } catch (error) {
        console.error("Failed to start server:", error);
    }
}
startServer();