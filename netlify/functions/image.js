const fs = require("fs")
const path = require("path")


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
					"Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
			}
		})


		if (!response.ok) {
			throw new Error(
				`Image request failed ${response.status}`
			)
		}


		const contentType =
			response.headers.get("content-type")
			|| "image/jpeg"


		const arrayBuffer =
			await response.arrayBuffer()


		return {

			statusCode: 200,

			headers: {
				"Content-Type": contentType,

				"Cache-Control":
					"public, max-age=86400"
			},

			body:
				Buffer.from(arrayBuffer)
					.toString("base64"),

			isBase64Encoded: true
		}


	} catch (error) {

		console.error(
			"IMAGE ERROR:",
			error.message
		)

		return fallback()
	}

}



function fallback() {

	const image =
		fs.readFileSync(
			path.join(
				process.cwd(),
				"img",
				"no-image.png"
			)
		)


	return {

		statusCode: 200,

		headers: {
			"Content-Type":
				"image/png",

			"Cache-Control":
				"public,max-age=86400"
		},

		body:
			image.toString("base64"),

		isBase64Encoded: true
	}
}