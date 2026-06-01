import express from 'express' // configurar "type": "module" no package.json
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// IMPORTAÇÃO CORRIGIDA
import { lerJSON, salvarJSON } from './rwjson.js'

const arquivo = './cadastro.json'

const app = express()

const PORTA = 3000

// __dirname para ES Modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Diretório das views
const baseDir = path.join(__dirname, 'templates')

// Middlewares
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// Rotas renderizando arquivos
app.get('/', (req, res) =>
    res.sendFile(path.join(baseDir, 'index.html'))
)

app.get('/cadastrar', (req, res) =>
    res.sendFile(path.join(baseDir, 'cadastrar.html'))
)

app.get('/sobre', (req, res) =>
    res.sendFile(path.join(baseDir, 'sobre.html'))
)

// Rota POST
app.post('/cadastrar', async (req, res) => {

    console.log(req.body)

    try {

        // body corrigido
        const novoDado = req.body

        const dados = await lerJSON(arquivo)

        dados.push(novoDado)

        // arquivos -> arquivo
        await salvarJSON(dados, arquivo)

        res.json(novoDado)

    } catch (error) {

        res.json({ erro: 'Erro ao salvar dados' })

    }
})

// Rota GET
app.get('/registro', async (req, res) => {

    try {

        const dados = await lerJSON(arquivo)

        res.json(dados)

    } catch (erro) {

        res.json({ erro: 'Erro ao ler dados' })

    }
})

// Middleware página 404
app.use((req, res) =>
    res.sendFile(path.join(baseDir, 'pg404.html'))
)

// Inicia servidor
app.listen(PORTA, () =>
    console.log(`Servidor rodando em http://localhost:${PORTA}`)
)