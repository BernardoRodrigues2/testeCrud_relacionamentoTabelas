const { DataTypes } = require('sequelize')

const db = require('../db/conn')

const Produto = db.define('produtos', {
    codProduto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nomeProduto: {
        type: DataTypes.STRING(30),
        allowNull: false
    },

    categoria: {
        type: DataTypes.STRING(40),
        allowNull: false
    },

    numero: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull:false
    },

    precoUnit: {
        type: DataTypes.DECIMAL(10,2), //Monetario
        allowNull: false
    }

},{
    timestamps: false,
    tableName: 'produtos'
})

module.exports = Produto;