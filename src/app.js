const express = require('express')
const app = express()
const db = require('../src/db')
app.use(express.json())

app.get('/api/saude', (req, res) => {
    res.json({status: 'Tudo certo'})
})

app.use((err, req, res, next) => {
    if(err.type === 'entity.parse.failed'){
        return res.status(400).json({
            erro: 'invalid_json',
            mensagem: 'JSON inválido'
        })
    }

    return next(err)
})

const contatosRouter = require('./routes/contatos')
app.use('/api/contatos', contatosRouter);

module.exports = app