import express from "express";
import type { Request, Response } from "express";

import { prisma} from "./db.js"

const app = express();

app.use(express.json());

app.get("/health",(req:Request,res:Response)=>{
    
    res.status(200).json({
        status:"ok",
        service:'workly-api',
        time:new Date().toISOString()
    })
})
app.get("/health/db",async (req:Request,res:Response)=>{
    const users = await prisma.user.count()
    res.status(200).json({
        status:"ok",
        database:'connected',
        users
    })
})


app.use((req:Request,res:Response)=>{
    res.status(404).json({
        error:"Not Found",
    })
})

export default app;