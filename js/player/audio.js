const audio = document.querySelector("#audioPlayer")

export function playEpisode(episode) {
	audio.src = episode.enclosureUrl
	if (localStorage.getItem(`ep${episode.id}`)) {
		const currentTimeInfo = localStorage.getItem(`ep${episode.id}`)
		audio.addEventListener('loadedmetadata', () => {
			audio.currentTime = Math.max(0, parseFloat(currentTimeInfo) - 10)
		}, { once: true })
	} else {
		audio.currentTime = 0
	}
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