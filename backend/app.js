import ProfileRoutes from "./routes/ProfileRoutes.js";
import express from "express"
import cors from "cors";

const app=express();
app.use(cors());

app.use(express.json()); //first middleware

app.use("/api/profile",ProfileRoutes);

app.listen(3000,()=>
{
    console.log("working fine backend")
})