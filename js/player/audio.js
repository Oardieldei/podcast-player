const audio = document.querySelector("#audioPlayer")

export function playEpisode(episode) {
	audio.src = episode.enclosureUrl
	audio.play()
}

export function pauseEpisode() {
	audio.pause()
}

export function togglePlay() {
	if (audio.paused) {
		audio.play()
	}
	else {
		audio.pause()
	}
}