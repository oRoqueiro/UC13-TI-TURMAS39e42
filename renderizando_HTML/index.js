import express from 'express'  // configurar "Type" : "module" em package.
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()

const PORTA = `3000`

// _ dirname para ES Modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

//console.log('Conteudo do dirname: ', __dirname)


// Definição do diretorio de "templates" como repositório de views
const baseDir = path.join(__dirname, 'templates')


//console.log('Diretório base de views:', baseDir)


app.get('/', (req, res)=>res.sendFile(path.join(baseDir, 'index.html')))
app.get('/cadastrar', (req, res)=>res.sendFile(path.join(baseDir, 'cadastrar.html')))


//Medware para carregar página de erro
app.use((req, res)=>res.sendFile(path.join(baseDir, 'pg404.html')))

// Inicia o serviço HTTP
app.listen(PORTA, ()=>console.log(`Servidor rodando em http://localhost:${PORTA}`))