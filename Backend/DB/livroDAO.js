import Livro from "../Models/livros.js";
import connect from "./conexao.js";

export default class LivroDAO {

    async gravar(livro) {
        if (livro instanceof Livro) {
            const conexao = await connect();
            const sql = 'INSERT INTO livro (liv_titulo, liv_autor, cli_cpf) VALUES (?, ?, ?)';
            const parametros = [
                livro.titulo,
                livro.autor,
                livro.cpf
            ];
            await conexao.execute(sql, parametros)
        }
    }
    async alterar(livro) {
        if (livro instanceof Livro) {
            const conexao = await connect();
            const sql = 'UPDATE livro SET liv_titulo=?, liv_autor=?, cli_cpf=? WHERE liv_id=?';
            const parametros = [
                livro.titulo,
                livro.autor,
                livro.cpf,
                livro.id
            ];
            await conexao.execute(sql, parametros)
            await conexao.release();
        }
    }
    async excluir(livro) {
        if (livro instanceof Livro) {
            const conexao = await connect();
            const sql = 'DELETE FROM livro WHERE liv_id = ?';
            const parametros = [livro.id];

            await conexao.execute(sql, parametros)
            await conexao.release();
        }
    }

    async consultar() {
        const conexao = await connect()
        const sql = 'SELECT * FROM livro ORDER BY liv_id LIMIT 7000'
        const [registros] = await conexao.query(sql);
        await conexao.release();

        let listaLivros = [];
        for (const registro of registros) {
            const livro = new Livro(
                registro.liv_id,
                registro.liv_titulo,
                registro.liv_autor,
                registro.cli_cpf);

            listaLivros.push(livro);

        }
        return listaLivros;
    }

    async consultarID(id) {
        id = id || null;
        const conexao = await connect()
        const sql = 'SELECT * FROM livro WHERE liv_id = ?'
        const [registros] = await conexao.query(sql, [id]);
        await conexao.release();

        let listaLivros = [];
        for (const registro of registros) {
            const livro = new Livro(
                registro.liv_id,
                registro.liv_titulo,
                registro.liv_autor,
                registro.cli_cpf);

            listaLivros.push(livro);

        }
        return listaLivros;
    }
}
