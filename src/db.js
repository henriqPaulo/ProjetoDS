const {DatabaseSync} = require('node:sqlite')
const path = require('node:path')

// Database para testes
// const arquivo = process.env.DB_FILE || path.join(__dirname, '..', 'database.sqlite');
// const db = new DatabaseSync(arquivo);

const db = new DatabaseSync(path.join(__dirname, '..', 'database.sqlite'))

db.exec(`
        Create table if not exists contatos (
            id integer primary key autoincrement,
            nome text not null,
            cpf text not null,
            email text not null unique,
            telefone text not null,
            cidade text not null,
            data_nascimento text not null,
            criado_em text not null default('now')
        );
    `);

module.exports = db;