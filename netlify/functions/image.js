exports.handler = async (event) => {

	const imageUrl =
		event.queryStringParameters?.url


	if (!imageUrl) {
		return fallback()
	}


	try {

		const response = await fetch(imageUrl, {
			headers: {
				"User-Agent": "Mozilla/5.0"
			}
		})


		if (!response.ok) {
			throw new Error(
				`Image request failed ${response.status}`
			)
		}


		const buffer =
			Buffer.from(
				await response.arrayBuffer()
			)


		return {
			statusCode: 200,

			headers: {
				"Content-Type":
					response.headers.get("content-type")
					|| "image/jpeg",

				"Cache-Control":
					"public, max-age=86400"
			},

			body:
				buffer.toString("base64"),

			isBase64Encoded: true
		}


	} catch(error) {

		console.error(
			"IMAGE ERROR:",
			error.message
		)

		return fallback()
	}

}


function fallback() {

	return {
		statusCode: 302,

		headers: {
			Location: "/img/no-image.png"
		}
	}
}