import dotenv from 'dotenv';
dotenv.config({ path: "./config/config.env" }); 

import express from 'express';
import cors from 'cors';
import { dbConnection } from "./database/dbConnection.js";
import {errorMiddleware} from "./error/error.js";
import reservationRouter from "./routes/reservationRoute.js";


const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173"],
    methods: ["POST"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(" API is working");
});

app.use("/api/v1/reservation",reservationRouter);

dbConnection();

// app.listen(4000,()=>{
//     console.log(`Server Running On Port ${process.env.PORT}`);
// });

app.use(errorMiddleware);


export default app;
