process.env.DB_FILE = ':memory:';

const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');
const {validarContato} = require('../src/validators');
const { json } = require('node:stream/consumers');

let server;
let base;

test.before(async () => {
  await new Promise((ok) => { server = app.listen(0, ok); }); // porta 0 = qualquer livre
  base = `http://localhost:${server.address().port}`;
});

test.after(() => server.close());

// função auxiliar para não repetir código
const post = (body) =>
fetch(`${base}/api/contatos`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

test('Cadastra contato válido (201)', async () =>{
  const r = await post({
    nome: 'Fulano',
    email: 'exemplo1@gmail.com',
    telefone: '96981253838',
    data_nascimento: '2007-03-18'
  });
  assert.strictEqual(r.status, 201);
})

test('Telefone com máscara é salvo só com dígitos', async () =>{
  const r = await post({
    nome: 'Fulano',
    email: 'exemplo2@gmail.com',
    telefone: '(96) 981253838',
    data_nascimento: '2007-03-18'
  })
  assert.deepStrictEqual(r.status, 201)
})

test('Email repetido', async () => {
  const r = await post({
    nome: 'Fulano',
    email: 'exemplo2@gmail.com',
    telefone: '(96) 981253838',
    data_nascimento: '2007-03-18'
  })
  const body = await r.json()

  assert.strictEqual(r.status, 409)
  assert.ok(body.erros.email)
})

test('Corpo vazio', async () => {
  const r = await post({
    nome: '',
    email: 'teste1@gmail.com',
    telefone: '1234567890',
    data_nascimento: '2012-03-18'
  })

  assert.strictEqual(r.status, 400)
})

test('Nome curto', async () => {
  const r = await post({
    nome: 'Pa',
    email: 'testeNovo@gmail.com',
    telefone: '27992481114',
    data_nascimento: '2020-02-18'
  })
  const body = await r.json()

  assert.strictEqual(r.status, 400)
  assert.ok(body.erros.nome)
})

test('email inválido', async () => {
  const r = await post({
    nome: 'teste',
    email: 'testegmail.com',
    telefone: '278888888',
    data_nascimento: '2001-12-10'
  })
  const body = await r.json()

  assert.strictEqual(r.status, 400)
  assert.ok(body.erros.email)
})

test('telefone inválido', async () => {
  const r = await post({
    nome: 'teste',
    email: 'teste2@gmail.com',
    telefone: '27888',
    data_nascimento: '2001-12-10'
  })
  const body = await r.json()

  assert.strictEqual(r.status, 400)
  assert.ok(body.erros.telefone)
})

test('data inexistente', async () => {
  const r = await post({
    nome: 'teste erro',
    email: 'testeErro@gmail.com',
    telefone: '96981253838',
    data_nascimento: '2024-02-31'
  })

  assert.strictEqual(r.status, 400)
})

test('data no futuro', async () => {
  const r = await post({
    nome: 'teste erro data',
    email: 'testeN@gmail.com',
    telefone: '96981253838',
    data_nascimento: '2028-07-12'
  })

  assert.strictEqual(r.status, 400)
})

test('GET /api/contatos', async () => {
  const r = await fetch(`${base}/api/contatos`)
  assert.strictEqual(r.status, 200)

  const contato = await r.json()
  assert.ok(Array.isArray(contato))
  assert.ok(contato.length >= 2)

  const encontrou = contato.some(contato => contato.email === 'exemplo2@gmail.com')
  assert.ok(encontrou)
})