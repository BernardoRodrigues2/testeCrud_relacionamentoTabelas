const { DataTypes } = require('sequelize')

const db = require('../db/conn')

const Usuarios = db.define('usuarios', {
    codUsuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    nome: {
        type: DataTypes.STRING(30),
        allowNull: false
    },

    email: {
        type: DataTypes.STRING(60),
        allowNull: false
    },

    senha: {
        type: DataTypes.STRING(15),
        allowNull: false
    }
},{
    timestamps: false,
    tableName: 'usuarios'
})

module.exports = Usuarios;