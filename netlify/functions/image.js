const fs = require("fs")
const path = require("path")

exports.handler = async (event) => {

	const imageUrl =
		event.queryStringParameters?.url


	if (!imageUrl) {
		return fallback()
	}


	try {

		const controller = new AbortController()

		const timeout = setTimeout(() => {
			controller.abort()
		}, 5000)


		const response = await fetch(imageUrl, {
			headers: {
				"User-Agent": "Mozilla/5.0"
			},
			signal: controller.signal
		})


		clearTimeout(timeout)


		if (!response.ok) {
			throw new Error(
				`Image request failed ${response.status}`
			)
		}

		const contentLength =
			response.headers.get("content-length")


		if (
			contentLength &&
			Number(contentLength) > 3_000_000
		) {
			throw new Error(
				"Image too large"
			)
		}


		const arrayBuffer =
			await response.arrayBuffer()


		if (arrayBuffer.byteLength > 3_000_000) {
			throw new Error(
				"Image too large"
			)
		}


		const buffer =
			Buffer.from(arrayBuffer)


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
				__dirname,
				"no-image.png"
			)
		)


	return {
		statusCode: 200,

		headers: {
			"Content-Type": "image/png",
			"Cache-Control":
				"public, max-age=86400"
		},

		body:
			image.toString("base64"),

		isBase64Encoded: true
	}
}