const formulario = document.getElementById("FormCliente");

formulario.onsubmit = gravarCliente;

exibirTabelaClientes();

function gravarCliente(evento) {
    if (validarFormulario()) {
        const nome = document.getElementById('nome').value;
        const cpf = document.getElementById('cpf').value;
        const telefone = document.getElementById('telefone').value;
        const email = document.getElementById('email').value;


        fetch("http://localhost:4000/cliente", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "nome": nome,
                "cpf": cpf,
                "telefone": telefone,
                "email": email,
            })
        })
            .then((resposta) => { return resposta.json() })
            .then((dados) => {
                if (dados.status) {
                    formulario.reset();
                    exibirTabelaClientes();
                }
                alert(dados.mensagem);

            })
            .catch((erro) => {
                alert("Não foi possível gravar o cliente:" + erro.message);
            })
    }
    evento.stopPropagation();
    evento.preventDefault();
}

function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g, '');
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
        return false;
    }
    let soma = 0;
    let resto;
    for (let i = 1; i <= 9; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if ((resto === 10) || (resto === 11)) {
        resto = 0;
    }

    if (resto !== parseInt(cpf.substring(9, 10))) {
        return false;
    }
    soma = 0;
    for (let i = 1; i <= 10; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }

    resto = (soma * 10) % 11;

    if ((resto === 10) || (resto === 11)) {
        resto = 0;
    }

    if (resto !== parseInt(cpf.substring(10, 11))) {
        return false;
    }

    return true;
}

function validarEmail(email) {
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return re.test(String(email).toLowerCase());
}

function validarTelefone(telefone) {
    const re = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    return re.test(telefone);
}

function validarFormulario() {

    const formValidado = formulario.checkValidity();
    if (formValidado) {
        formulario.classList.remove("was-validated");
    }
    else {
        formulario.classList.add("was-validated");
    }

    return formValidado;
}

function excluirCliente(cpf) {
    if (confirm("Deseja realmente excluir esse cliente?")) {
        fetch("http://localhost:4000/cliente/" + cpf, { method: "DELETE" })
            .then((resposta) => {
                if (resposta.ok) {
                    return resposta.json();
                }
            })
            .then((dados) => {
                if (dados.status) {
                    exibirTabelaClientes();
                }
                alert(dados.mensagem);
            })
            .catch((erro) => {
                alert("Não foi possível excluir o cliente:" + erro.message);
            })
    }
}

function exibirTabelaClientes() {
    const espacoTabela = document.getElementById('tabela');
    espacoTabela.innerHTML = "";

    fetch("http://localhost:4000/cliente", { method: "GET" })
        .then((resposta) => {
            if (resposta.ok) {
                return resposta.json();
            }
        })
        .then((dados) => {
            if (dados.status) {
                const tabela = document.createElement('table');
                tabela.className = 'table table-striped table-hover';

                const cabecalho = document.createElement('thead');
                cabecalho.innerHTML = `
                    <tr>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Telefone</th>
                        <th>Email</th>
                        <th>Ações</th>
                    </tr>
                `;
                tabela.appendChild(cabecalho);

                const corpoTabela = document.createElement('tbody');
                for (const cliente of dados.clientes) {
                    const linha = document.createElement('tr');
                    linha.innerHTML = `
                        <td>${cliente.nome}</td>
                        <td>${cliente.cpf}</td>
                        <td>${cliente.telefone}</td>
                        <td>${cliente.email}</td>
                        <td>
                        <button type="button" class="btn btn-danger" onclick="excluirCliente('${cliente.cpf}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                            <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                            </svg></button>
                        </td>
                    `;
                    corpoTabela.appendChild(linha);
                }
                tabela.appendChild(corpoTabela);
                espacoTabela.appendChild(tabela);
            }
        })
}

