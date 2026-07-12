import { getTrendingPodcasts, searchPodcasts, getPodcastDetails } from "../api/podcastApi.js"
import { createPodcastPage } from "./podcast-list.js"
import { createPodcastItemPage } from "./podcast-item.js"
import { createPlaylistPage } from "./playlist.js"

const mainItem = document.querySelector('.main')

export async function fillMainPodcastTranding() {
	mainItem.innerHTML = ''
	showLoader()

	try {
		const response = await getTrendingPodcasts()

		mainItem.append(createPodcastPage(response, 'Trending Podcasts'))
	} finally {
		hideLoader()
	}
}

export async function fillMainPodcastSearch(query) {
	const searchItem = document.querySelector(".search")
	const quer = searchItem.value.trim()

	if (!quer) {
		fillMainPodcastTranding()
		return
	}

	mainItem.innerHTML = ''
	showLoader()

	try {
		const response = await searchPodcasts(query)
		if (!response) {
			return
		}

		mainItem.append(createPodcastPage(response, `Search: ${searchItem.value}`))
	} finally {
		hideLoader()
	}
}

export async function fillMainPodcastInfo(id) {
	mainItem.innerHTML = ''
	showLoader()

	try {
		const response = await getPodcastDetails(id)

		mainItem.append(createPodcastItemPage(response, 'Podcast Info?'))
	} finally {
		hideLoader()
	}
}

const loader = document.querySelector(".loader")

function showLoader() {
	loader.classList.remove("displayNone")
}

function hideLoader() {
	loader.classList.add("displayNone")
}

export function fillMainPlaylist() {
	mainItem.innerHTML = ""

	mainItem.append(
		createPlaylistPage()
	)
}