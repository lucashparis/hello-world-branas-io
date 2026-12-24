class FetchHttpClient {

	async get (url) {
		const response = await fetch(url);
		return response.json();
	}

	async post (url, data) {
		const response = await fetch(url, { 
			method: "post", 
			headers: { "content-type": "application/json" }, 
			body: JSON.stringify(data)
		});
		if (!response.ok) throw new Error((await response.json()).message);
		return response.json();
	}

	async delete (url) {
		await fetch(url, { 
			method: "delete" 
		});
	}
}