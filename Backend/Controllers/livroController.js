import Livro from "../Models/livros.js";

export default class LivroController {

    gravar(requisicao, resposta) {
        if (requisicao.method === "POST" && requisicao.is("application/json")) {
            const dados = requisicao.body;
            if (dados.titulo && dados.autor && dados.cpf) {
                const livro = new Livro(null, dados.titulo, dados.autor, dados.cpf);
                livro.gravar()
                    .then(() => {
                        resposta.status(200).json({
                            status: true,
                            mensagem: "Livro gravado com sucesso"
                        });
                    })
                    .catch((erro) => {
                        resposta.status(500).json({
                            status: false,
                            mensagem: "Erro ao gravar o livro " + erro.message
                        });
                    });
            }
            else {
                resposta.status(400).json({
                    status: false,
                    mensagem: "Informe todos os dados do livro (Titulo, , Telefone, Email)"
                })
            }

        }
        else {
            resposta.status(400).json({
                status: false,
                mensagem: "Requisição inválida"
            });
        }
    };

    alterar(requisicao, resposta) {
        if (requisicao.method === "PUT" || requisicao.method === "PATCH" && requisicao.is("application/json")) {
            const dados = requisicao.body;
            const id = requisicao.params.id;
            if (id && dados.titulo && dados.autor && dados.cpf) {
                const livro = new Livro(id, dados.titulo, dados.autor, dados.cpf);
                livro.alterar()
                    .then(() => {
                        resposta.status(200).json({
                            status: true,
                            mensagem: "livro atualizado com sucesso"
                        });
                    })
                    .catch((erro) => {
                        resposta.status(500).json({
                            status: false,
                            mensagem: "Erro ao atualizar o livro " + erro.message
                        });
                    });
            }
            else {
                resposta.status(400).json({
                    status: false,
                    mensagem: "Informe todos os dados do livro (Título, Autor, CPF). O ID deve ser informado na url."
                })
            }

        }
        else {
            resposta.status(400).json({
                status: false,
                mensagem: "Requisição inválida"
            });
        }
    };

    excluir(requisicao, resposta) {
        if (requisicao.method === "DELETE") {
            const id = requisicao.params.id;
            if (id) {
                const livro = new Livro(id);
                livro.consultarID(id)
                    .then((listaLivros) => {
                        const livro = listaLivros[0]
                        if (livro) {
                            livro.excluir()
                                .then(() => {
                                    resposta.status(200).json({
                                        status: true,
                                        mensagem: "Livro excluido com sucesso"
                                    })
                                })
                                .catch((erro) => {
                                    resposta.status(500).json({
                                        status: false,
                                        mensagem: "Erro ao excluir o livro: " + erro.message
                                    })
                                })
                        }
                        else {
                            resposta.status(404).json({
                                status: false,
                                mensagem: "Livro não encontrado"
                            })
                        }
                    })
                    .catch((erro) => {
                        resposta.status(500).json({
                            status: false,
                            mensagem: "Erro ao consultar o livro para exclusão: " + erro.message
                        });
                    });
            }
            else {
                resposta.status(400).json({
                    status: false,
                    mensagem: "Informe o ID do Livro"
                });
            }

        }
        else {
            resposta.status(400).json({
                status: false,
                mensagem: "Requisição inválida"
            });
        }
    };

    consultar(requisicao, resposta) {
        if (requisicao.method === "GET") {
            const id = requisicao.params.id;
            const livro = new Livro();
            if (id) {
                livro.consultarID(id)
                    .then((listaLivros) => {
                        if (listaLivros.length > 0) {
                            resposta.status(200).json({
                                status: true,
                                message: "Consulta realizada com sucesso",
                                livros: listaLivros
                            });
                        }
                        else {
                            resposta.status(404).json({
                                status: false,
                                mensagem: "Livro não encontrado"
                            })
                        }
                    })
                    .catch((erro) => {
                        resposta.status(500).json({
                            status: false,
                            mensagem: "Erro ao consultar o livro: " + erro.message
                        });
                    });
            }
            else {
                livro.consultar()
                    .then((listaLivros) => {
                        resposta.status(200).json({
                            status: true,
                            message: "Consulta realizada com sucesso",
                            livros: listaLivros
                        });
                    })
                    .catch((erro) => {
                        resposta.status(500).json({
                            status: false,
                            mensagem: "Erro ao consultar os livros: " + erro.message
                        });
                    });
            }
        }
        else {
            resposta.status(400).json({
                status: false,
                mensagem: "Requisição inválida"
            });
        }
    };
}