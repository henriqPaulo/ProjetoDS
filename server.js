const express = require('express')
const app = require('./src/app')
const PORTA = 3333

app.listen(PORTA, () => {});

const path = require('node:path')
app.use(express.static(path.join(__dirname, 'public')))

require('./src/db')
