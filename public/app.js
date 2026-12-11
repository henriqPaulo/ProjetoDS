const lista = document.getElementById('lista');

function formatarTelefone(telefone) {
    const ddd = telefone.slice(0, 2);
    const parte1 = telefone.slice(2, 7);
    const parte2 = telefone.slice(7, 11);
    return `(${ddd}) ${parte1}-${parte2}`;
}

function formatarData(data) {
    const partes = data.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function formatarCpf(cpf) {
    return cpf.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}

async function carregarContatos() {
    const response = await fetch('/api/contatos');
    const contatos = await response.json();

    lista.textContent = '';
    contatos.forEach(contatos => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
        <td>${contatos.nome}</td>
        <td>${formatarCpf(contatos.cpf)}</td>
        <td>${contatos.email}</td>
        <td>${formatarTelefone(contatos.telefone)}</td>
        <td>${contatos.cidade}</td>
        <td>${formatarData(contatos.data_nascimento)}</td>
        `;
        lista.appendChild(tr);
    })
}

function populateList(){
    const data = Array.from({ length: contatos })
        .map
}

const html = {
    get(element){
        document.querySelector(element)
    }
}

let perPage = 5
const state = {
    page: 1,
    perPage,
    totalPage: Math.ceil(data.length / perPage)
}

const controls = {
    next(){
        state.page++

        const lastPage = state.page > state.totalPage
        if(lastPage){
            state.page--
        }
    },
    prev(){
        state.page--

        if(state.page < 1){
            state.page++
        }
    },
    goTo(page){
        state.page = page

        if(page > state.totalPage){
            state.page = state.totalPage
        }
        if(page < 1){
            page = 1
        }
    },
    createListeners(){
        html.get('.primeiro').addEventListener('click', () => {
            controls.goTo(1)
            update()
        })
        html.get('.prev').addEventListener('click', () => {
            controls.prev()
            update()
        })
        html.get('.next').addEventListener('click', () => {
            controls.next()
            update()
        })
        html.get('.last').addEventListener('click', () => {
            controls.lastPage()
            update()
        })
    }
}

function update() {

}

input.addEventListener('input', () => {
    carregarElementos()
})

// const list = document.getElementById('list')
// let timer = null
// let controller = null

// input.addEventListener('input', () => {
//     clearTimeout(timer)
//     timer = setTimeout(async () => {
//         controller?.abort()
//         controller = new AbortController()

//         try {
//             const res = await fetch(`/api/contatos?busca=${encodeURIComponent(q)}`, {
//                 signal: controller.signal
//             })
//             const contatos = await res.json()

//             contatos.forEach(contatos => {
//                 const tr = document.createElement('tr');
//                 tr.innerHTML = `
//                     <td>${contatos.nome}</td>
//                     <td>${formatarCpf(contatos.cpf)}</td>
//                     <td>${contatos.email}</td>
//                     <td>${formatarTelefone(contatos.telefone)}</td>
//                     <td>${contatos.cidade}</td>
//                     <td>${formatarData(contatos.data_nascimento)}</td>
//                 `;
//                 list.appendChild(tr);
//             })

//         } catch (err) {
//             if (err.nome !== "AbortError")
//                 console.error(err)
//         }
//     }, 300)
// })

carregarContatos();

const botao = document.getElementById('botao-salvar');

function mostrarErros(erros) {
    const campos = {
        nome: document.getElementById('erro-nome'),
        cpf: document.getElementById('erro-cpf'),
        email: document.getElementById('erro-email'),
        telefone: document.getElementById('erro-tel'),
        cidade: document.getElementById('erro-cidade'),
        data_nascimento: document.getElementById('erro-data')
    }
    const camposInput = {
        nome: document.getElementById('nome'),
        cpf: document.getElementById('cpf'),
        email: document.getElementById('email'),
        telefone: document.getElementById('telefone'),
        cidade: document.getElementById('cidade'),
        data_nascimento: document.getElementById('data_nascimento')
    }

    for (const [key, campo] of Object.entries(camposInput)) {
        if (erros[key]) {
            campos[key].textContent = erros[key];
            campo.classList.add('invalido');
        } else {
            campo.classList.remove('invalido');
            campos[key].textContent = '';
        }
    }
}
function limparErros() {
    mostrarErros({})
}

const form = document.getElementById('form-contatos')
form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    try {
        const dados = {
            nome: document.getElementById('nome').value,
            cpf: document.getElementById('cpf').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            cidade: document.getElementById('cidade').value,
            data_nascimento: document.getElementById('data_nascimento').value
        }
        botao.disabled = true;
        botao.textContent = 'Salvando...';
        limparErros();

        const response = await fetch('/api/contatos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        const resultado = await response.json()

        if (response.ok) {
            form.reset();
            document.getElementById('mensagem').textContent = 'Sucesso ao salvar contato!';
            document.getElementById('mensagem').className = 'mensagem sucesso';
            limparErros();
            await carregarContatos();
        } else {
            document.getElementById('mensagem').textContent = 'Erro ao salvar contato';
            document.getElementById('mensagem').className = 'mensagem falha';
            mostrarErros(resultado.erros);
        }
    } catch (erro) {
        console.error(erro);
    } finally {
        botao.disabled = false;
        botao.textContent = 'Salvar';
    }
})