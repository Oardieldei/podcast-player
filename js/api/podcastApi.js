export async function getTrendingPodcasts() {
	const response = await fetch("/api/trending")

	return response.json()
}


export async function searchPodcasts(query) {
	const response = await fetch(
		`/api/search?q=${query}`
	)

	return response.json()
}


export async function getPodcastDetails(id) {
	const response = await fetch(
		`/api/podcast/${id}`
	)

	return response.json()
}