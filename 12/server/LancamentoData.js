const Lancamento = require("./Lancamento");

class LancamentoData {

	constructor (connection) {
		this.connection = connection;
	}

	async getLancamentos () {
		const lancamentosData = await this.connection.query("select * from financas_pessoais.lancamento", [])
		const lancamentos = [];
		for (const lancamentoData of lancamentosData) {
			lancamentos.push(new Lancamento(lancamentoData.id_lancamento, lancamentoData.mes, lancamentoData.categoria, lancamentoData.tipo, parseFloat(lancamentoData.valor)));
		}
		return lancamentos;
	}

	async saveLancamento (lancamento) {
		const [saved] = await this.connection.query("insert into financas_pessoais.lancamento (mes, categoria, tipo, valor) values ($1, $2, $3, $4) returning id_lancamento", [lancamento.mes, lancamento.categoria, lancamento.tipo, lancamento.valor]);
		return saved.id_lancamento;
	}

	async deleteLancamento (idLancamento) {
		await this.connection.query("delete from financas_pessoais.lancamento where id_lancamento = $1", [idLancamento]);
	}
}

module.exports = LancamentoData;