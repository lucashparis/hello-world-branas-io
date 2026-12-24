const Lancamento = require("./Lancamento");

class LancamentoController {

	constructor (httpServer, lancamentoData) {
		httpServer.register("get", "/api/lancamentos", async function  (params, body) {
			const lancamentos = await lancamentoData.getLancamentos();
			return lancamentos;
		});

		httpServer.register("post", "/api/lancamentos", async function  (params, body) {
			const lancamento = new Lancamento(undefined, body.mes, body.categoria, body.tipo, body.valor);
			const idLancamento = await lancamentoData.saveLancamento(lancamento);
			return { idLancamento };
		});

		httpServer.register("delete", "/api/lancamentos/:idLancamento", async function  (params, body) {
			const idLancamento = params.idLancamento;
			await lancamentoData.deleteLancamento(idLancamento);
		});
	}
}

module.exports = LancamentoController;