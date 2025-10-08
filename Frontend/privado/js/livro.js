const formulario = document.getElementById("FormLivro");

formulario.onsubmit = gravarLivro;

exibirTabelaLivros();

carregarClientes();

function gravarLivro(evento) {
    if (validarFormulario()) {
        const titulo = document.getElementById('titulo').value;
        const autor = document.getElementById('autor').value;
        const cpf = document.getElementById('cliente').value;


        fetch("http://localhost:4000/livro", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "titulo": titulo,
                "autor": autor,
                "cpf": cpf,
            })
        })
            .then((resposta) => { return resposta.json() })
            .then((dados) => {
                if (dados.status) {
                    formulario.reset();
                    exibirTabelaLivros();
                }
                alert(dados.mensagem);

            })
            .catch((erro) => {
                alert("Não foi possível gravar o livro:" + erro.message);
            })
    }
    evento.stopPropagation();
    evento.preventDefault();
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

function carregarClientes() {
    fetch("http://localhost:4000/cliente", { method: "GET" })
        .then((resposta) => {
            if (resposta.ok) {
                return resposta.json();
            }
        })
        .then((dados) => {
            if (dados.status) {
                const selectClientes = document.getElementById("cliente");
                for (const cliente of dados.clientes) {
                    const option = document.createElement("option");
                    option.innerHTML = `<option value="${cliente.cpf}">${cliente.nome}</option>`;

                    option.value = cliente.cpf;

                    option.textContent = cliente.nome;

                    selectClientes.appendChild(option);
                }
            }
        })
        .catch((erro) => {
            alert("Não foi possível recuperar os clientes do backend:" + erro.message);
        });
}
function excluirLivro(id) {
    if (confirm("Deseja realmente excluir esse livro?")) {
        fetch("http://localhost:4000/livro/" + id, { method: "DELETE" })
            .then((resposta) => {
                if (resposta.ok) {
                    return resposta.json();
                }
            })
            .then((dados) => {
                if (dados.status) {
                    exibirTabelaLivros();
                }
                alert(dados.mensagem);
            })
            .catch((erro) => {
                alert("Não foi possível excluir o livro:" + erro.message);
            })
    }
}

function exibirTabelaLivros() {
    const espacoTabela = document.getElementById('tabela');
    espacoTabela.innerHTML = "";

    fetch("http://localhost:4000/livro", { method: "GET" })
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
                        <th>ID</th>
                        <th>Título</th>
                        <th>Autor</th>
                        <th>CPF</th>
                        <th>Acões</th>
                    </tr>
                `;
                tabela.appendChild(cabecalho);

                const corpoTabela = document.createElement('tbody');
                for (const livro of dados.livros) {
                    const linha = document.createElement('tr');
                    linha.innerHTML = `
                        <td>${livro.id}</td>
                        <td>${livro.titulo}</td>
                        <td>${livro.autor}</td>
                        <td>${livro.cpf}</td>
                        <td>
                        <button type="button" class="btn btn-danger" onclick="excluirLivro('${livro.id}')">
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
