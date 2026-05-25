// const { where } = require('sequelize')

const Produto = require('../models/Produto')

const cadastrar = async (req, res) => {
    const valores = req.body

    if (!valores.nomeProduto || !valores.categoria || !valores.numero || !valores.quantidade || !valores.precoUnit) {
        return res.status(400).json({ message: 'Todos os campos são obrigatorios!' })
    }

    try {
        await Produto.create(valores)
        res.status(201).json({ message: 'Produto cadastrados com sucesso!' })
    } catch (err) {
        res.status(500).json({ message: 'Erro ao cadastrar o Produto!', err })
        console.log('Erro ao cadastrar o Produto!', err)
    }
}

const listar = async (req, res) => {
    try {
        const dados = await Produto.findAll()
        res.status(200).json(dados)
    } catch (err) {
        res.status(500).json({ message: 'Erro ao listar Produto!', err })
        console.error('Erro ao listar Produto!', err)
    }
}

const buscarPorCod = async (req, res) => {
    const id = req.params.id

    try {
        const dados = await Produto.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Não foi possivel encontrar dados!' })
        } else {
            res.status(200).json(dados)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao buscar o Produto!', err })
        console.error('Erro ao buscar o Produto!', err)
    }
}

const buscarPorNome = async (req, res) => {
    const nomeProduto = req.params.nomeProduto

    try {
        const dados = await Produto.findOne({ where: { nomeProduto: nome } })
        if (!dados) {
            res.status(404).json({ message: 'Não foi possivel encontrar o nome do Produto!' })
        } else {
            res.status(200).json(dados)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao buscar o nome do Produto!', err })
        console.error('Erro ao buscar o nome do Produto!', err)
    }
}

const excluir = async (req, res) => {
    const id = req.params.id

    try {
        const dados = await Produto.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Não foi possivel encontrar Produto no Banco de Dados!' })
        } else {
            await Produto.destroy({ where: { codProduto: id } })
            res.status(200).json({ message: 'Produto excluido com sucesso!'})
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao excluir o Produto!', err })
        console.error('Erro ao excluir o Produto!', err)
    }
}

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body

    try {
        let dados = await Produto.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Não foi possivel encontrar Produto no Banco de Dados!' })
        } else {
            await Produto.update(valores, { where: { codProduto: id } })
            dados = await Produto.findByPk(id)
            res.status(200).json(dados)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao atualizar o Produto!', err })
        console.error('Erro ao atualizar o Produto!', err)
    }
}

module.exports = { cadastrar, listar, buscarPorCod, buscarPorNome, excluir, atualizar };