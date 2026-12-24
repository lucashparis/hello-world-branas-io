const ValidationError = require("./ValidationError");

class Lancamento {

	constructor (idLancamento, mes, categoria, tipo, valor) {
		this.idLancamento = idLancamento;
		this.mes = mes;
		if (!mes) {
			throw new ValidationError("Lançamento Inválido: O mês é obrigatório");
		}
		if (tipo !== "receita" && tipo !== "despesa") {
			throw new ValidationError("Lançamento Inválido: Tipo deve ser receita ou despesa");
		}
		if (!(valor > 0)) {
			throw new ValidationError("Lançamento Inválido: Valor deve ser maior que zero");
		}
		if (!categoria) {
			throw new ValidationError("Lançamento Inválido: A Categoria é obrigatória");
		}
		this.categoria = categoria;
		this.tipo = tipo;
		this.valor = valor;
	}
}

module.exports = Lancamento;