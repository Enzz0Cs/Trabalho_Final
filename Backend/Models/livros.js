import LivroDAO from "../DB/livroDAO.js"

export default class Livro {
    #id
    #titulo
    #autor
    #cpf

    constructor(id = 0, titulo = "", autor = "", cpf = "") {
        this.#id = id;
        this.#titulo = titulo;
        this.#autor = autor;
        this.#cpf = cpf;
    };

    get id() {
        return this.#id;

    }
    set id(id) {
        this.#id = id;
    }

    get titulo() {
        return this.#titulo;
    }

    set titulo(titulo) {
        this.#titulo = titulo;
    }

    get autor() {
        return this.#autor;
    }

    set autor(autor) {
        this.#autor = autor;
    }


    get cpf() {
        return this.#cpf;
    }

    set cpf(cpf) {
        this.#cpf = cpf;
    }

    toString() {
        return `
        ID: ${this.#id}\n 
        Titulo: ${this.#titulo}\n
        Autor: ${this.#autor}\n
        CPF: ${this.#cpf}\n
        `;
    }
    toJSON() {
        return {
            id: this.#id,
            titulo: this.#titulo,
            autor: this.#autor,
            cpf: this.#cpf
        }
    }

    async gravar() {
        const livroDAO = new LivroDAO();
        await livroDAO.gravar(this);
    }

    async alterar() {
        const livroDAO = new LivroDAO();
        await livroDAO.alterar(this);
    }

    async excluir() {
        const livroDAO = new LivroDAO();
        await livroDAO.excluir(this);
    }

    async consultar() {
        const livroDAO = new LivroDAO();
        return await livroDAO.consultar();
    }

    async consultarID(id) {
        const livroDAO = new LivroDAO();
        return await livroDAO.consultarID(id);
    }
}