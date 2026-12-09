const express = require('express')
const db = require('../db')
const router = express.Router()
require('../db')
const {validarContato} = require('../validators')

router.post('/', (req, res) => {
    
    const {erros, dados} = validarContato(req.body)
    
    if(erros.email === 'Email já existe'){
        return res.status(409).json({mensagem: 'Email já cadastrado', erros})
    }
    if(Object.keys(erros).length > 0){
        return res.status(400).json({mensagem: 'Dados inválidos.', erros})
    }
    
    const {nome, cpf, email, telefone, cidade, data_nascimento} = dados
    
    try{
        const resultado = db
        .prepare('INSERT INTO contatos (nome, cpf, email, telefone, cidade, data_nascimento) VALUES (?, ?, ?, ?, ?, ?)')
        .run(nome, cpf, email, telefone, cidade, data_nascimento);
    
        resultado.lastInsertRowid
    
        res.status(201).json({mensagem: "Tudo ok", id: resultado.lastInsertRowid})
    }catch(erro){
        console.error(erro)
        res.status(500).json({mensagem: "Erro interno ao salvar o contato"})
    }
    
})

router.get('/', (req, res) => {
    

    const contatos = db.prepare('SELECT nome, cpf, email, telefone, cidade, data_nascimento FROM contatos ORDER BY nome').all()
    res.json(contatos)
})


module.exports = router