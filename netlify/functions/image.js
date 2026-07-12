const fallback = require("fs")
const path = require("path")


exports.handler = async (event) => {

	const imageUrl =
		event.queryStringParameters?.url


	if (!imageUrl) {
		return getFallback()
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
				`Image request failed ${response.status}`
			)
		}


		const contentType =
			response.headers.get("content-type")
			|| "image/jpeg"


		const buffer =
			Buffer.from(
				await response.arrayBuffer()
			)


		return {
			statusCode:200,

			headers:{
				"Content-Type":contentType,
				"Cache-Control":
					"public, max-age=86400"
			},

			body:
				buffer.toString("base64"),

			isBase64Encoded:true
		}


	}
	catch(error){

		console.error(
			"IMAGE ERROR:",
			error.message
		)

		return getFallback()

	}

}


function getFallback(){

	const file =
		path.join(
			__dirname,
			"../../img/no-image.png"
		)


	const image =
		fallback.readFileSync(file)


	return {

		statusCode:200,

		headers:{
			"Content-Type":
				"image/png"
		},

		body:
			image.toString("base64"),

		isBase64Encoded:true
	}
}