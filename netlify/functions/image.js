exports.handler = async (event) => {

	const imageUrl =
		event.queryStringParameters?.url


	if (!imageUrl) {
		return redirectFallback()
	}


	try {

		const response = await fetch(imageUrl, {
			headers: {
				"User-Agent":
					"Mozilla/5.0"
			}
		})


		if (!response.ok) {
			throw new Error(
				`HTTP ${response.status}`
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
					"public,max-age=86400"
			},

			body:
				buffer.toString("base64"),

			isBase64Encoded: true
		}


	}
	catch(error) {

		console.log(
			"IMAGE FALLBACK:",
			imageUrl,
			error.message
		)

		return redirectFallback()
	}
}



function redirectFallback(){

	return {
		statusCode: 302,

		headers:{
			Location:
				"/img/no-image.png",

			"Cache-Control":
				"public,max-age=86400"
		}
	}
}