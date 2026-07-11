import { getTrendingPodcasts, searchPodcasts } from "../api/podcastApi.js"
import { createPodcastPage } from "./podcast-list.js"

const mainItem = document.querySelector('.main')

export async function fillMainPodcastTranding() {
	mainItem.innerHTML = ''

	const response = await getTrendingPodcasts()

	mainItem.append(createPodcastPage(response))
}

export async function fillMainPodcastSearch(query) {
	const searchItem = document.querySelector(".search")
	const quer = searchItem.value.trim()

	if (!quer) {
		return
	}

	mainItem.innerHTML = ''

	const response = await searchPodcasts(query)
	if (!response) {
		return
	}

	mainItem.append(createPodcastPage(response))
}