const express = require('express')
const db = require('../db')
const router = express.Router()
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

router.put('/:id', (req, res) => {
    const {id} = req.params

    const existe = db.prepare('SELECT id FROM contatos WHERE id = ?').get(id)
    if(!existe){
        return res.status(404).json({mensagem: 'Contato não encontrado'})
    }

    const {erros, dados} = validarContato(req.body, id)
    if(erros.email === 'Email já existe'){
        return res.status(409).json({mensagem: 'Email já cadastrado', erros})
    }
    if(Object.keys(erros).length > 0){
        return res.status(400).json({mensagem: 'Dados inválidos', erros})
    }

    const {nome, cpf, email, telefone, cidade, data_nascimento} = dados
    db.prepare(
        `UPDATE contatos
        SET nome = ?, cpf = ?, email = ?, telefone = ?, cidade = ?, data_nascimento = ?
        WHERE id = ?`
    ).run(nome, cpf, email, telefone, cidade, data_nascimento, id)

    res.json({id: Number(id), ...dados})
})

router.post('/', (req, res) => {
    async function bulkInsert(conn, rows, batchSize = 500) {
        for(const batch of chunk(rows, batchSize)){
            const placeholders = batch.map(() => '(?, ?, ?, ?, ?, ?)').join(', ')
            const values = batch.flatMap
        }
    }
})

router.get('/', (req, res) => {
    const busca = (req.query.busca || '').trim()
    const pagina = Math.max(1, parseInt(req.query.pagina, 10) || 1)
    const limite = 5
    const offset = (pagina - 1) * limite

    let sql = 'SELECT id, nome, cpf, email, telefone, cidade, data_nascimento FROM contatos'
    const params = []

    if(busca){
        sql += ' WHERE nome LIKE ? OR cpf LIKE ? OR email LIKE ? OR telefone LIKE ? OR cidade LIKE ?'
        params.push(`%${busca}%`, `%${busca}%`, `%${busca}%`, `%${busca}%`, `%${busca}%`)
    }

    sql += ' ORDER BY nome LIMIT ? OFFSET ?'
    params.push(limite, offset)

    const contatos = db.prepare(sql).all(...params)
    res.json(contatos)
})

router.get('/total', (req, res) => {
    const totalCt = 'SELECT id, nome, cpf, email, telefone, cidade, data_nascimento FROM contatos'
    const total = db.prepare(totalCt).all()
    res.json(total)
})

router.delete('/:id', (req, res) => {
    const {id} = req.params
    const resultado = db.prepare('DELETE FROM contatos WHERE id = ?').run(id)

    if(resultado.changes === 0) {
        return res.status(400).json({mensagem: 'Contato não encontrado'})
    }

    res.status(204).send()
})

module.exports = router