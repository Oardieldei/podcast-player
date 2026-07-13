const { searchPodcasts } = require("./podcastIndex")


exports.handler = async(event)=>{

	try{

		const query =
			event.queryStringParameters.q


		if(!query){
			return {
				statusCode:400,
				body:JSON.stringify({
					message:"Search query required"
				})
			}
		}


		const podcasts =
			await searchPodcasts(query)


		return {
			statusCode:200,
			body:JSON.stringify(podcasts)
		}


	}catch(error){

		console.error(error)

		return {
			statusCode:500,
			body:JSON.stringify({
				message:"Search failed"
			})
		}
	}

}