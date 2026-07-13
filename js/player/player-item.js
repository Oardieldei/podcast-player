import { togglePlay } from "./audio.js"
import { updatePlayingTime } from "./player-info.js"
import { getCurrentEpisode, getCurrentPodcast } from "./player-state.js"
import {
	addToPlaylist,
	isInPlaylist
} from "../sub/playlist-storage.js"

const audio = document.querySelector("#audioPlayer")
const playButton = document.querySelector('.player__btn_play')
const progress = document.querySelector('.player__progress')
const progressBar = document.querySelector('.player__progress_filled')
const progressPoint = document.querySelector('.player__progress_point')
const progressTitle = document.querySelector('.player__progress__title')
const playlistButton = document.querySelector("#playlist-add")

export function addPlayerControlsActions() {
	playButton.addEventListener(
		"click",
		() => {
			if (!playButton.classList.contains('disabled')) togglePlay()
		}
	)

	audio.addEventListener(
		"play",
		() => {
			playButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22" width="52" height="52"><rect x="7" y="5" width="3.5" height="14" rx="1"/><rect x="13.5" y="5" width="3.5" height="14" rx="1"/></svg>`
		}
	)

	audio.addEventListener(
		"pause",
		() => {
			playButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22" width="52" height="52"><polygon points="8,5 19,12 8,19" /></svg>`
		}
	)

	audio.addEventListener(
		"timeupdate",
		() => {
			const progress = audio.currentTime / audio.duration * 100

			progressBar.style.width = `${progress}%`
			progressPoint.style.left = `${progress}%`
			updatePlayingTime()
			saveEpisodeTime()
		}
	)

	audio.addEventListener('loadstart', () => {
		playButton.classList.remove('disabled')
		progressTitle.classList.remove('displayNone')
	})

	playlistButton.addEventListener("click", () => {
		const current = {}
		current.episode = getCurrentEpisode()
		current.podcast = getCurrentPodcast()

		if (!current) {
			return
		}

		const added =	addToPlaylist(current.episode, current.podcast)

		showPlaylistSuccess(playlistButton)
	}
	)
}

function showPlaylistSuccess(button) {
	const oldText = button.textContent
	button.textContent = "✓"
	button.classList.add("added")

	setTimeout(() => {
		button.textContent = oldText
		button.classList.remove("added")
	}, 1200)
}

export function progressbarAction() {
	let isDragging = false

	function scrub(e) {
		const rect = progress.getBoundingClientRect()
		const x = e.clientX - rect.left

		let percent = x / rect.width
		percent = Math.min(1, Math.max(0, percent))

		audio.currentTime = percent * audio.duration
	}

	progress.addEventListener("pointerdown", (e) => {
		if (
			e.target.closest(".player__progress__title") ||
			e.target.closest(".player__progress_title__info_icon")
		) {
			return
		}
		if (!audio.duration) return
		isDragging = true
		progress.setPointerCapture(e.pointerId)
		scrub(e)
	})

	progress.addEventListener("pointermove", (e) => {
		if (!isDragging) return
		scrub(e)
	})

	progress.addEventListener("pointerup", (e) => {
		isDragging = false
		progress.releasePointerCapture(e.pointerId)
	})

	progress.addEventListener("pointercancel", () => {
		isDragging = false
	})
}

function saveEpisodeTime() {
	let episode = getCurrentEpisode()
	const episodeId = episode.id
	localStorage.setItem(`ep${episodeId}`, audio.currentTime)
}