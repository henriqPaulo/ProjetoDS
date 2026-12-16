const lista = document.getElementById('lista')
const form = document.getElementById('form-contatos')
const botao = document.getElementById('botao-salvar')
const botaoCancelar = document.getElementById('botao-cancelar')
const inputId = document.getElementById('contato-id')
const barraPesquisa = document.getElementById('barraPesquisa')
const btnPrev = document.getElementById('btn-prev')
const btnNext = document.getElementById('btn-next')
const spanPagina = document.getElementById('pagina-atual')
const spanProxima = document.getElementById('prxPagina')
const spanTotal = document.getElementById('totalPagina')
const spanMin = document.getElementById('minPagina')
const spanReg = document.getElementById('totalReg')
const limite = 5

let paginaAtual = 1;
let termoBusca = '';
let contatosCarregados = [];

function formatarTelefone(telefone) {
    if (!telefone) return ''
    const ddd = telefone.slice(0, 2);
    const parte1 = telefone.slice(2, 7);
    const parte2 = telefone.slice(7, 11);
    return `(${ddd}) ${parte1}-${parte2}`;
}

function formatarData(data) {
    if (!data) return '';
    const partes = data.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function formatarCpf(cpf) {
    if (!cpf) return '';
    return cpf.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

async function carregarContatos() {
    const params = new URLSearchParams({
        pagina: paginaAtual,
        ...(termoBusca && { busca: termoBusca })
    });

    const response = await fetch(`/api/contatos?${params.toString()}`);
    const contatos = await response.json();
    contatosCarregados = contatos;

    const contatosCt = await fetch('/api/contatos/total')
    const total = await contatosCt.json()

    lista.textContent = '';

    if (contatos.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="7" style="text-align: center;">Nenhum contato encontrado.</td>`;
        lista.appendChild(tr);
    } else {
        contatos.forEach(contatos => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="px-5 py-2">${contatos.nome}</td>
                <td class="px-5 py-2">${formatarCpf(contatos.cpf)}</td>
                <td class="px-5 py-2">${contatos.email}</td>
                <td class="px-5 py-2">${formatarTelefone(contatos.telefone)}</td>
                <td class="px-5 py-2">${contatos.cidade}</td>
                <td class="px-5 py-2">${formatarData(contatos.data_nascimento)}</td>
                <td class="px-5 py-2">
                    <button type="button" class="btn-editar hover:text-sky-400 transition-all" data-id="${contatos.id}">Editar</button>
                    <button type="button" class="btn-excluir hover:text-sky-400 transition-all" data-id="${contatos.id}">Excluir</button>
                </td>
            `;
            lista.appendChild(tr);
        });
    }

    let totalItens = total.length
    let totalPaginas = Math.ceil(totalItens/limite)

    if(paginaAtual === totalPaginas) spanProxima.textContent = ''
    else spanProxima.textContent = paginaAtual + 1

    if(paginaAtual != 1) spanMin.textContent = paginaAtual - 1
    else spanMin.textContent = ''
    
    spanTotal.textContent = `Total de páginas: ${totalPaginas}`
    spanReg.textContent = `Total de registros: ${totalItens}`
    spanPagina.textContent = paginaAtual;



    btnPrev.disabled = paginaAtual <= 1;
    btnNext.disabled = contatos.length < 5;
}

barraPesquisa.addEventListener('input', () => {
    termoBusca = barraPesquisa.value.trim();
    paginaAtual = 1;
    carregarContatos();
});

btnPrev.addEventListener('click', () => {
    if (paginaAtual > 1) {
        paginaAtual--;
        carregarContatos();
    }
});

btnNext.addEventListener('click', () => {
    paginaAtual++;
    carregarContatos();
});

lista.addEventListener('click', async (evento) => {
    const id = evento.target.dataset.id;
    if (!id) return;
    if (evento.target.classList.contains('btn-excluir')) {
        if (!confirm('Tem certeza que deseja excluir este contato?')) return;

        try {
            const response = await fetch(`/api/contatos/${id}`, { method: 'DELETE' });
            if (response.ok) {
                if (contatosCarregados.length === 1 && paginaAtual > 1) {
                    paginaAtual--;
                }
                await carregarContatos();
            } else {
                alert('Erro ao excluir contato.');
            }
        } catch (erro) {
            console.error(erro);
        }
    }

    if (evento.target.classList.contains('btn-editar')) {
        const contato = contatosCarregados.find(c => String(c.id) === String(id));
        if (!contato) return;

        inputId.value = contato.id;
        document.getElementById('nome').value = contato.nome;
        document.getElementById('cpf').value = contato.cpf;
        document.getElementById('email').value = contato.email;
        document.getElementById('telefone').value = contato.telefone;
        document.getElementById('cidade').value = contato.cidade;
        document.getElementById('data_nascimento').value = contato.data_nascimento;

        botao.textContent = 'Atualizar';
        botaoCancelar.style.display = 'inline-block';
        limparErros();
        form.scrollIntoView({ behavior: 'smooth' });
    }
});

function sairModoEdicao() {
    form.reset();
    inputId.value = '';
    botao.textContent = 'Salvar contato';
    botaoCancelar.style.display = 'none';
    limparErros();
}

botaoCancelar.addEventListener('click', sairModoEdicao);

function mostrarErros(erros = {}) {
    const campos = {
        nome: document.getElementById('erro-nome'),
        cpf: document.getElementById('erro-cpf'),
        email: document.getElementById('erro-email'),
        telefone: document.getElementById('erro-tel'),
        cidade: document.getElementById('erro-cidade'),
        data_nascimento: document.getElementById('erro-data')
    };
    const camposInput = {
        nome: document.getElementById('nome'),
        cpf: document.getElementById('cpf'),
        email: document.getElementById('email'),
        telefone: document.getElementById('telefone'),
        cidade: document.getElementById('cidade'),
        data_nascimento: document.getElementById('data_nascimento')
    };

    for (const [key, campo] of Object.entries(camposInput)) {
        if (erros[key]) {
            campos[key].textContent = erros[key] || '';
            campo.classList.add('invalido');
        } else {
            campo.classList.remove('invalido');
            if(campos[key]){
                campos[key].textContent = erros[key] || '';
            }
        }
    }
}

function limparErros() {
    mostrarErros({});
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const idEdicao = inputId.value;
    const editando = Boolean(idEdicao);

    try {
        const dados = {
            nome: document.getElementById('nome').value,
            cpf: document.getElementById('cpf').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            cidade: document.getElementById('cidade').value,
            data_nascimento: document.getElementById('data_nascimento').value
        };

        botao.disabled = true;
        botao.textContent = editando ? 'Atualizando...' : 'Salvando...';
        limparErros();

        const url = editando ? `/api/contatos/${idEdicao}` : '/api/contatos';
        const method = editando ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        const resultado = await response.json();

        if (response.ok) {
            sairModoEdicao();
            document.getElementById('mensagem').textContent = editando
                ? 'Contato atualizado com sucesso!'
                : 'Sucesso ao salvar contato!';
            document.getElementById('mensagem').className = 'mensagem sucesso';
            await carregarContatos();
        } else {
            document.getElementById('mensagem').textContent = editando
                ? 'Erro ao atualizar contato'
                : 'Erro ao salvar contato';
            document.getElementById('mensagem').className = 'mensagem falha';
            mostrarErros(resultado.erros);
        }
    } catch (erro) {
        console.error(erro);
    } finally {
        botao.disabled = false;
        botao.textContent = inputId.value ? 'Atualizar' : 'Salvar contato';
    }
});

carregarContatos();