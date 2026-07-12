const fs = require("fs")
const path = require("path")
const sharp = require("sharp")


exports.handler = async(event)=>{

	const imageUrl =
		event.queryStringParameters?.url


	if(!imageUrl){
		return fallback()
	}


	try{

		const controller =
			new AbortController()


		const timeout =
			setTimeout(
				()=>controller.abort(),
				7000
			)


		const response =
			await fetch(imageUrl,{
				headers:{
					"User-Agent":
					"Mozilla/5.0",

					"Accept":
					"image/*"
				},

				signal:
				controller.signal
			})


		clearTimeout(timeout)


		if(!response.ok){
			throw new Error(
				`HTTP ${response.status}`
			)
		}


		const buffer =
			Buffer.from(
				await response.arrayBuffer()
			)


		const resized =
			await sharp(buffer)
				.resize(
					300,
					300,
					{
						fit:"cover"
					}
				)
				.jpeg({
					quality:80
				})
				.toBuffer()



		return {

			statusCode:200,

			headers:{
				"Content-Type":
					"image/jpeg",

				"Cache-Control":
					"public,max-age=86400"
			},

			body:
				resized.toString("base64"),

			isBase64Encoded:true
		}


	}catch(error){

		console.error(
			"IMAGE ERROR:",
			error.message
		)

		return fallback()
	}

}



function fallback(){

	const image =
		fs.readFileSync(
			path.join(
				__dirname,
				"no-image.png"
			)
		)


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