const { where } = require('sequelize')

const Usuario = require('../models/Usuario')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    if (!valores.nome || !valores.email || !valores.senha) {
        return res.status(400).json({ message: 'Todos os campos são obrigatorios!' })
    }

    try {
        await Usuario.create(valores)
        res.status(201).json({ message: 'Usuario cadastrados com sucesso!' })
    } catch (err) {
        res.status(500).json({ message: 'Erro ao cadastrar o Usuario!', err })
        console.log('Erro ao cadastrar o Usuario!', err)
    }
}

const listar = async (req, res) => {
    try {
        const dados = await Usuario.findAll()
        res.status(200).json(dados)
    } catch (err) {
        res.status(500).json({ message: 'Erro ao listar Usuario!', err })
        console.error('Erro ao listar Usuario!', err)
    }
}

const buscarPorCod = async (req, res) => {
    const id = req.params.id
    
    try {
        const dados = await Usuario.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Não foi possivel encontrar dados!' })
        } else {
            res.status(200).json(dados)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao buscar o Usuario!', err })
        console.error('Erro ao buscar o Usuario!', err)
    }
}

const buscarPorNome = async (req, res) => {
    const nome = req.params.nome
    console.log(nome)

    try {
        const dados = await Usuario.findOne({ where: { nome: nome } })
        if (!dados) {
            res.status(404).json({ message: 'Não foi possivel encontrar o nome do Usuario!' })
        } else {
            res.status(200).json(dados)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao buscar o nome do Usuario!', err })
        console.error('Erro ao buscar o nome do Usuario!', err)
    }
}

const excluir = async (req, res) => {
    const id = req.params.id
    console.log(id)

    try {
        const dados = await Usuario.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Não foi possivel encontrar Usuario no Banco de Dados!' })
        } else {
            await Usuario.destroy({ where: { codUsuario: id } })
            res.status(200).json({ message: 'Usuario excluido com sucesso!'})
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao excluir o Usuario!', err })
        console.error('Erro ao excluir o Usuario!', err)
    }
}

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body
    console.log(id)
    console.log(valores)

    try {
        let dados = await Usuario.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Não foi possivel encontrar Usuario no Banco de Dados!' })
        } else {
            await Usuario.update(valores, { where: { codUsuario: id } })
            dados = await Usuario.findByPk(id)
            res.status(200).json(dados)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao atualizar o Usuario!', err })
        console.error('Erro ao atualizar o Usuario!', err)
    }
}

module.exports = { cadastrar, listar, buscarPorCod, buscarPorNome, excluir, atualizar };