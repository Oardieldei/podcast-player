import { fillMainPodcastInfo } from "../pages/create-pages.js"
import { highlightEpisode } from "../pages/find-episode.js"

const infoItem = document.querySelector('.player__progress__title')
const infoItemPodcast = infoItem.querySelector('.player__progress__title_podcast')
const infoItemEpisode = infoItem.querySelector('.player__progress__title_episode')
const infoItemTime = infoItem.querySelector('.player__time')
const infoItemInfoIcon = infoItem.querySelector('.player__progress_title__info_icon')
const audio = document.querySelector("#audioPlayer")

export function updatePlayeingEpisodeInfo(episode, podcast) {
	infoItemPodcast.textContent = podcast.title
	infoItemEpisode.textContent = episode.title

	infoItemInfoIcon.onclick = async () => {
		await fillMainPodcastInfo(podcast.id)
		highlightEpisode(episode.id)
	}
}

export function updatePlayingTime() {
	infoItemTime.textContent = `${getReadableTime(audio.currentTime)} / ${getReadableTime(audio.duration)} | `
}


export function getReadableTime(time) {
	const totalSeconds = Math.floor(time)

	const hours = Math.floor(totalSeconds / 3600)
	const minutes = Math.floor((totalSeconds % 3600) / 60)
	const seconds = totalSeconds % 60

	if (hours > 0) {
		return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
	}

	return `${minutes}:${String(seconds).padStart(2, "0")}`
}