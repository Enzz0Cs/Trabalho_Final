import Cliente from "../Models/clientes.js";
import connect from "./conexao.js";

export default class ClienteDAO {

    async gravar(cliente) {
        if (cliente instanceof Cliente) {
            const conexao = await connect();
            const sql = 'INSERT INTO cliente (cli_cpf, cli_nome, cli_telefone, cli_email) VALUES (?, ?, ?, ?)';
            const parametros = [
                cliente.cpf,
                cliente.nome,
                cliente.telefone,
                cliente.email
            ];
            await conexao.execute(sql, parametros)
        }
    }
    async alterar(cliente) {
        if (cliente instanceof Cliente) {
            const conexao = await connect();
            const sql = 'UPDATE cliente SET cli_nome=?, cli_telefone=?, cli_email=? WHERE cli_cpf=?';
            const parametros = [
                cliente.nome,
                cliente.telefone,
                cliente.email,
                cliente.cpf
            ];
            await conexao.execute(sql, parametros)
            await conexao.release();
        }
    }
    async excluir(cliente) {
        if (cliente instanceof Cliente) {
            const conexao = await connect();
            const sql = 'DELETE FROM cliente WHERE cli_cpf = ?';
            const parametros = [cliente.cpf];

            await conexao.execute(sql, parametros)
            await conexao.release();
        }
    }

    async consultar() {
        const conexao = await connect()
        const sql = 'SELECT * FROM cliente ORDER BY cli_cpf LIMIT 7000'
        const [registros] = await conexao.query(sql);
        await conexao.release();

        let listaClientes = [];
        for (const registro of registros) {
            const cliente = new Cliente(
                registro.cli_cpf,
                registro.cli_nome,
                registro.cli_telefone,
                registro.cli_email);

            listaClientes.push(cliente);

        }
        return listaClientes;
    }

    async consultarCPF(cpf) {
        cpf = cpf || null;
        const conexao = await connect()
        const sql = 'SELECT * FROM cliente WHERE cli_cpf = ?'
        const [registros] = await conexao.query(sql, [cpf]);
        await conexao.release();

        let listaClientes = [];
        for (const registro of registros) {
            const cliente = new Cliente(
                registro.cli_cpf,
                registro.cli_nome,
                registro.cli_telefone,
                registro.cli_email);

            listaClientes.push(cliente);

        }
        return listaClientes;
    }
}
