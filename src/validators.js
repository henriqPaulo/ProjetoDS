const db = require('./db')
require('./db')

function validarContato(body, idIgnorar = null){
    const erros = {}
    const dados = {}
    
    const entrada = body && typeof body === 'object' ? body : {}
    const nome = typeof entrada?.nome === 'string' ? entrada.nome.trim() : ''
    const email = typeof entrada?.email === 'string' ? entrada.email.trim().toLowerCase() : ''
    const telefone = typeof entrada?.telefone === 'string' ? entrada.telefone.trim().replace(/[^0-9]/g, '') : ''
    const cidade = typeof entrada?.cidade === 'string' ? entrada.cidade.trim() : ''
    const cpf = typeof entrada?.cpf === 'string' ? entrada.cpf.trim() : ''

    const validarCpf = (cpf) => {
        const reg = /^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/
        return reg.test(cpf)
    }

    if(!cpf){
        erros.cpf = 'CPF obrigatório'
    }else if(!validarCpf(cpf)){
        erros.cpf = 'Formato incorreto'
    }else{
        dados.cpf = cpf
    }

    if(!cidade){
        erros.cidade = 'Cidade obrigatório'
    }else if(cidade.length > 120){
        erros.cidade = 'Nome muito longo'
    }else{
        dados.cidade = cidade
    }

    function validarData(){
        const data_nascimento = typeof entrada?.data_nascimento === 'string' ? entrada.data_nascimento.trim() : ''
        const dataRe = /^(\d{4})-(\d{2})-(\d{2})$/
        const bate = dataRe.exec(data_nascimento)

        if(!data_nascimento){
            return erros.data_nascimento = 'Data obrigatória'
        }

        if(!bate){
            return erros.data_nascimento = 'Formato inválido'
        }

        const ano = parseInt(bate[1], 10)
        const mes = parseInt(bate[2], 10) -1
        const dia = parseInt(bate[3], 10)
        
        const data = new Date(ano, mes, dia)
        if(data.getFullYear() !== ano || data.getMonth() !== mes || data.getDate() !== dia){
            return erros.data_nascimento = 'Data inexistente'
        }

        const hoje = new Date()
        if(data > hoje){
            return erros.data_nascimento = 'Data futura'
        }

        return data_nascimento
    }

    dados.data_nascimento = validarData()

    const validarTelefone = (telefone) => {
        const reg = /^[0-9]{10,11}$/
        return reg.test(telefone)
    }
    const telValido = validarTelefone(telefone)

    if(!telefone){
        erros.telefone = 'Telefone obrigatório'
    }else if(!telValido){
        erros.telefone = 'Formato incompativel'
    }else if(telefone.length < 10 && telefone.length > 11){
        erros.telefone = 'Precisa ter entre 10 e 11 digitos (ddd + número)'
    }else{
        dados.telefone = telefone
    }

    const validarEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        return re.test(email)
    }
    const emailLimpo = email ? email.trim().toLowerCase() : ''

    if(!email){
        erros.email = 'Email obrigatório'
    }else if(!validarEmail(emailLimpo)){
        erros.email = 'Email fora da formatação'
    }else if(email.length > 150){
        erros.email = 'Email muito longo'
    }else{
        const emailExiste = idIgnorar 
        ? db.prepare('SELECT 1 FROM contatos WHERE email = ? AND id "= ?').get(emailLimpo, idIgnorar)
        : db.prepare('SELECT 1 FROM contatos WHERE email = ?').get(emailLimpo)

        if(emailExiste){
            erros.email = 'Email já existe'
        }else{
            dados.email = email 
        }
    }

    if(!nome){
        erros.nome = 'Nome obrigatório'
    }else if(nome.length <= 2){
        erros.nome = 'Precisa ter mais de 2 caracteres.'
    }else if(typeof nome != 'string'){
        erros.nome = 'Tipo de dado inválido'
    }else if(nome.length > 100){
        erros.nome = 'Nome muito longo'
    } else{
        dados.nome = nome
    }

    return { erros, dados }
}

module.exports = {validarContato}