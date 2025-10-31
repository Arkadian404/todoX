import express from 'express';
import router from './routes/taskRouters.js';
import {connectDB} from "./config/db.js" ;
import dotenv from "dotenv";
import cors from "cors";
import path from 'path';

dotenv.config();

const port = process.env.PORT || 5000 

const __dirname = path.resolve();

const app = express();

app.use(express.json());

app.use("/api/tasks", router)

if (process.env.NODE_ENV !== 'production') {
    app.use(cors({origin: 'http://localhost:5173'}));
}


if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, "../fe/dist")));
    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../fe/dist/index.html"));
    });
}

connectDB().then(() => {
    app.listen(3000, () => {
        console.log("Hello!!!")
    });
});





