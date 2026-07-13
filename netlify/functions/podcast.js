const {
	getPodcastDetails
}=require("./podcastIndex")


exports.handler = async(event)=>{

	try{

		const id =
			event.path.split("/").pop()


		const podcast =
			await getPodcastDetails(id)


		return {
			statusCode:200,
			body:JSON.stringify(podcast)
		}


	}catch(error){

		console.error(error)

		return {
			statusCode:500,
			body:JSON.stringify({
				message:"Failed to load podcast"
			})
		}
	}

}