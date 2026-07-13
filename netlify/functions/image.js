exports.handler = async (event) => {

	const imageUrl =
		event.queryStringParameters?.url


	if (!imageUrl) {
		return fallback()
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


		const contentLength =
			response.headers.get("content-length")


		if (
			contentLength &&
			Number(contentLength) > 4_000_000
		) {
			throw new Error(
				"Image too large"
			)
		}


		const buffer =
			Buffer.from(
				await response.arrayBuffer()
			)


		if (buffer.length > 4_000_000) {
			throw new Error(
				"Image too large"
			)
		}


		return {

			statusCode:200,

			headers:{
				"Content-Type":
					response.headers.get("content-type")
					|| "image/jpeg",

				"Cache-Control":
					"public,max-age=86400"
			},

			body:
				buffer.toString("base64"),

			isBase64Encoded:true
		}


	}
	catch(error){

		console.log(
			"IMAGE FALLBACK:",
			error.message
		)

		return fallback()
	}
}



function fallback(){

	return {

		statusCode:302,

		headers:{
			Location:
				"/img/no-image.png",

			"Cache-Control":
				"public,max-age=86400"
		}
	}
}