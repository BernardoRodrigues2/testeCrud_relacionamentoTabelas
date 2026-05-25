const Usuario = require('../models/Usuario')
const Produto = require('../models/Produto')
const Movimento = require('../models/Movimento')

const cadastrar = async (req, res) => {
    const valores = req.body

    if (!valores.idUsuario || !valores.idProduto || !valores.tipo || !valores.qtdeMov || !valores.data) {
        return res.status(400).json({ message: 'Todos os campos são obrigatorios!' })
    }

    try {
        // 1 => Verificar se o produto existe
        const produto = await Produto.findByPk(valores.idProduto)

        if (!produto) {
            return res.status(404).json({ message: 'Produto inexistente' })
        }

        // 2 => Verificar se o usuário existe
        const usuario = await Usuario.findByPk(valores.idUsuario)

        if (!usuario) {
            return res.status(404).json({ message: 'Usuario inexistente' })
        }

        let novaQuantidade = produto.quantidade

        // 3 => Entrada no estoque
        if (valores.tipo === 'ENTRADA') {
            novaQuantidade += valores.qtdeMov
        }

        // 4 => Saída no estoque
        else if (valores.tipo === 'SAIDA') {

            if (produto.quantidade < valores.qtdeMov) {
                return res.status(400).json({ message: 'Quantidade insuficiente no estoque!' })
            }

            novaQuantidade -= valores.qtdeMov
        }

        // 5 => Tipo inválido
        else {
            return res.status(400).json({ message: 'Tipo de movimentação inválida' })
        }

        // Atualiza estoque
        await produto.update({ quantidade: novaQuantidade })

        // Cria movimentação
        const movimento = await Movimento.create(valores)

        res.status(201).json(movimento)

    } catch (err) {
        console.error('Erro ao cadastrar movimentação!', err)

        res.status(500).json({message: 'Erro ao cadastrar movimentação!',err})
    }

    console.log(valores)
}

module.exports = { cadastrar };