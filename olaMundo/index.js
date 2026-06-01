const express = require(`express`)
const app = express()

const PORTA = `3000`

// Rota raiz
app.get(`/`, (req, res)=>res.send(`<h1 style ="color:blue">Bem Vindo</h1>`))

// Inicia o serviço HTTP
app.listen(PORTA, ()=>console.log(`Servidor rodando em http://localhost:${PORTA}`))