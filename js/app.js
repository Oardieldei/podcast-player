import { volumeActions } from "./header/volume.js"
import { getTrendingPodcasts } from "./api/podcastApi.js"

export async function runApp() {
	volumeActions()
	const newData = await getTrendingPodcasts()
	console.log(newData)
}