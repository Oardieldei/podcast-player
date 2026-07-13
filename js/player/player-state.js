let currentEpisode = null
let currentPodcast = null

export function setCurrentEpisode(episode, podcast) {
	currentEpisode = episode
	currentPodcast = podcast
}

export function getCurrentEpisode() {
	return currentEpisode
}

export function getCurrentPodcast() {
	return currentPodcast
}