import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dbConnection from './bd.js'
import dotenv from 'dotenv'

dotenv.config()
const PORT = process.env.PORT || 3000 
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const baseDir = path.join(__dirname, 'templates')
const app = express()

app.use(express.urlencoded({extended: true }))
app.use(express.json())

app.get('/',(req, res)=>{
    res.sendFile(path.join(baseDir, 'index.html'))
})

app.get('/cadastrar', (req, res)=>{
    res.sendFile(path.join(baseDir, 'cadastrar.html'))
})

app.listen(PORT, ()=> console.log(`http://localhost:${PORT}`))

app.post('/cadastrar/pets', async (req, res)=> {
    try {
        const {id_cli, nome, sexo, especie, raca, peso, tamanho, idade, doenca, obs} = req.body
        const sql = "INSET INTO pets (id_cli, nome, sexo, especie, raca, peso, tamanho, idade, doenca, obs) VALUES(?,?,?,?,?,?,?,?,?,?)"
        const con = await dbConnection()
        const [r] = await con.execute(sql, [id_cli, nome, sexo, especie, raca, parseFloat(peso), tamanho, parseInt(idade), doenca, obs])
        await con.end()
        res.status(201).json({status: 201, id: r.insertId})
    } catch (e) {
        res.status(400).json({ erro: e.message})

    }
})