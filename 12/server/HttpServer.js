const express = require("express");
const ValidationError = require("./ValidationError");

class HttpServer {

	constructor () {
		this.app = express();
		this.app.use(express.json());
		this.app.use("/", express.static("./client"));
	}

	register (method, url, callback) {
		this.app[method](url, async function  (req, res) {
			try {
				const output = await callback(req.params, req.body);
				res.json(output);
			} catch (error) {
				if (error instanceof ValidationError) return res.status(422).json({ message: error.message });
				console.error(error);
				res.status(500).json({ message: "Erro interno" });
			}
		});
	}

	listen (port) {
		this.app.listen(port);
	}
}

module.exports = HttpServer;