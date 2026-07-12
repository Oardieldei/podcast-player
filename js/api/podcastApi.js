export async function getTrendingPodcasts() {
	const response = await fetch("/api/trending")

	return response.json()
}

export async function getPodcastDetails(id) {
	const response = await fetch(
		`/api/podcast/${id}`
	)
	
	return response.json()
}

let controller = null

export async function searchPodcasts(query) {
	if (controller) {
		controller.abort()
	}

	controller = new AbortController()

	try {
		const response = await fetch(
			`/api/search?q=${encodeURIComponent(query)}`,
			{
				signal: controller.signal,
			}
		)

		const data = await response.json()

		return data
	} catch (error) {
		if (error.name === "AbortError") {
			return null
		}

		throw error
	}
}