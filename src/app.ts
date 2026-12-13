import express ,{type Request, type Response} from "express";

const app = express();

app.use(express.json());

app.get("/health",(req:Request,res:Response)=>{
    res.status(200).json({
        status:"ok",
        service:'workly-api',
        time:new Date().toISOString()
    })
})

app.use((req:Request,res:Response)=>{
    res.status(404).json({
        error:"Not Found",
    })
})

export default app;