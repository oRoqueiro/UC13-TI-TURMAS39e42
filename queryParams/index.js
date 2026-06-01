import express from 'express' 
const app = express()

const PORTA = `3000`

// Rota raiz
app.get(`/`, (req, res)=>res.send(`<h1 style="color:blue">Olá Mundo</h1>`))

// Rota Bem Vindo
app.get('/bemvindo', (req, res)=>{ // parametros opcionais

    let { nome } = req.query
    let mensagem = nome? `<p>Olá ${nome} seja bem vindo!!!!</p>`:`
<form action="/bemvindo">
   <label>Nome</label>
   <input type="text" name="nome"/>
   <input type="submit"/>
</form>
`

    res.send(mensagem)
})

// Inicia o serviço HTTP
app.listen(PORTA, ()=>console.log(`Servidor rodando em http://localhost:${PORTA}`))