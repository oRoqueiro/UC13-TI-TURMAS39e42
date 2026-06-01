import express from 'express' 
const app = express()

const PORTA = `3000`


// Rota raiz
app.get('/', (req, res)=>res.send('<h1 style="color:blue">Olá Mundo</h1>'))


// Rota Bem Vindo
app.get(['/bemvindo','/bemvindo/:nome],(req, res)=>{
    
    let { nome='' } = req.params
    res.send('<p>Olá ${nome} seja bem vindo!!!!</p>')
})


// Inicia o serviço HTTP
app.listen(PORTA, ()=>console.log(`Servidor rodando em http://localhost:${PORTA}`))