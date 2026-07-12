const { getTrendingPodcasts } = require("./podcastIndex")


exports.handler = async () => {

	try {

		const podcasts = await getTrendingPodcasts()

		return {
			statusCode: 200,
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify(podcasts)
		}

	}
	catch(error){

		console.error(error)

		return {
			statusCode:500,
			body: JSON.stringify({
				message:"Failed to load trending podcasts"
			})
		}
	}
}