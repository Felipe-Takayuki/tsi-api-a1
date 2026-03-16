import express, {Request, Response} from "express"
import morgan  from  "morgan"
const app = express()
const PORT = 3000

app.use(express.json())
app.use(morgan("dev"))
app.get("/", (req: Request, res: Response) => {
    res.json({"message": "Paulo o menino seguro"})
})

 
app.get("/saudacao/:nome",(req: Request, res: Response) => {
    const nome = req.params.nome;
    res.json({mensagem: `Olá ${nome}`})
})

app.post("/saudacao", (req: Request, res: Response ) => {
    const {nome} = req.body
    res.json({mensagem: `Olá ${nome}`})
})

app.listen(PORT, () => {
    console.log("Servidor executando em localhost:"+PORT)
})

