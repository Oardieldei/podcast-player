const crypto = require("crypto")


const BASE_URL = "https://api.podcastindex.org/api/1.0"


function createAuthHeaders() {
	const apiKey = process.env.PODCAST_KEY
	const apiSecret = process.env.PODCAST_SECRET
	const userAgent = process.env.PODCAST_USER_AGENT

	const apiDate = Math.floor(Date.now() / 1000).toString()

	const hash = crypto
		.createHash("sha1")
		.update(apiKey + apiSecret + apiDate)
		.digest("hex")

	return {
		"X-Auth-Key": apiKey,
		"X-Auth-Date": apiDate,
		"Authorization": hash,
		"User-Agent": userAgent,
		"Accept": "application/json"
	}
}

function formatPodcast(feed) {
	return {
		id: feed.id,
		title: feed.title,
		author: feed.author,
		image: feed.image,
		artwork: feed.artwork,
		description: feed.description,
		url: feed.url,
		trendScore: feed.trendScore,
		categories: formatCategories(feed.categories)
	}
}

function formatCategories(categories = {}) {
	return Object.values(categories)
}


async function getTrendingPodcasts() {

	const response = await fetch(
		`${BASE_URL}/podcasts/trending`,
		{
			headers: createAuthHeaders()
		}
	)


	if (!response.ok) {
		const errorText = await response.text()

		throw new Error(
			`Podcast Index error ${response.status}: ${errorText}`
		)
	}


	const data = await response.json()

	return data.feeds.map(formatPodcast)
}

async function searchPodcasts(query) {

	const response = await fetch(
		`${BASE_URL}/search/byterm?q=${encodeURIComponent(query)}`,
		{
			headers: createAuthHeaders()
		}
	)


	if (!response.ok) {
		const errorText = await response.text()

		throw new Error(
			`Podcast Index error ${response.status}: ${errorText}`
		)
	}


	const data = await response.json()

	return data.feeds.map(formatPodcast)
}

async function getPodcastDetails(id) {

	const podcastResponse = await fetch(
		`${BASE_URL}/podcasts/byfeedid?id=${id}`,
		{
			headers: createAuthHeaders()
		}
	)


	if (!podcastResponse.ok) {
		throw new Error(
			`Podcast Index error ${podcastResponse.status}`
		)
	}


	const podcastData = await podcastResponse.json()


	const episodes = await getPodcastEpisodes(id)


	return formatPodcastDetails(
		podcastData.feed,
		episodes
	)
}

async function getPodcastEpisodes(id) {

	const response = await fetch(
		`${BASE_URL}/episodes/byfeedid?id=${id}`,
		{
			headers: createAuthHeaders()
		}
	)


	if (!response.ok) {
		const errorText = await response.text()

		throw new Error(
			`Podcast Index error ${response.status}: ${errorText}`
		)
	}


	const data = await response.json()

	return data.items
}

function formatEpisode(episode) {
	return {
		id: episode.id,
		title: episode.title,
		description: episode.description,
		datePublishedPretty: episode.datePublishedPretty,
		enclosureUrl: episode.enclosureUrl,
		episodeType: episode.episodeType,
		image: episode.image,
		feedImage: episode.feedImage
	}
}

function formatPodcastDetails(podcast, episodes) {

	console.log("FORMAT PODCAST:")
	console.log(podcast)
	return {
		id: podcast.id,
		title: podcast.title,
		description: podcast.description,
		author: podcast.author,
		image: podcast.image,
		artwork: podcast.artwork,
		categories: formatCategories(podcast.categories),
		episodes: episodes.map(formatEpisode)
	}
}


module.exports = {
	getTrendingPodcasts,
	searchPodcasts,
	getPodcastDetails
}