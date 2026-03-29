import express from "express";
import { router } from "./routes";
import swaggerRouter from "./swagger";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api", router);


app.use("/api", swaggerRouter);

export default app;