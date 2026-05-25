const express = require('express')
const app = express()

const cors = require('cors')

const conn = require('./db/conn')

const usuarioController = require('./controller/Usuario.controller')
const produtoController = require('./controller/Produto.controller')
const movimentoController = require('./controller/Movimento.controller')

const hostname = 'localhost'
const PORT = 3000

// -------------------------- MiddleWare -------------------------------

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())

// ---------------------------------------------------------------------

// ------------------------------ Rotas --------------------------------

// Rotas dos Usuarios: 
app.post('/usuario', usuarioController.cadastrar)
app.get('/usuarios', usuarioController.listar)
app.get('/usuario/:id', usuarioController.buscarPorCod)
app.get('/usuario/buscar/:nome', usuarioController.buscarPorNome)
app.delete('/usuario/:id', usuarioController.excluir)
app.put('/usuario/:id', usuarioController.atualizar)

// Rotas dos Produtos: 
app.post('/produto', produtoController.cadastrar)
app.get('/produtos', produtoController.listar)
app.get('/produto/:id', produtoController.buscarPorCod)
app.get('/produto/buscar/:nome', produtoController.buscarPorNome)
app.delete('/produto/:id',produtoController.excluir)
app.put('/produto/:id', produtoController.atualizar)

// Rotas dos Movimentos: 
app.post('/movimento', movimentoController.cadastrar)


// Rota padrão:
app.get('/', (req,res) =>{
    res.status(200).json({ message: 'Aplicação rodando!'})
})

// ---------------------------------------------------------------------

// ---------------------------- Server ---------------------------------

conn.sync()
.then(()=>{
    app.listen(PORT,hostname, ()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})

.catch((err) =>{
    console.log('Erro ao rodar Aplicação!')
})

// ---------------------------------------------------------------------