exports.handler = async(event)=>{

	const url =
		event.queryStringParameters.url


	if(!url){
		return {
			statusCode:404
		}
	}


	try{

		const response =
			await fetch(url)


		const buffer =
			await response.arrayBuffer()


		return {
			statusCode:200,
			headers:{
				"Content-Type":
				response.headers.get("content-type")
			},
			body:
			Buffer.from(buffer)
			.toString("base64"),

			isBase64Encoded:true
		}


	}catch(e){

		return {
			statusCode:500
		}

	}

}