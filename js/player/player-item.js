import { togglePlay } from "./audio.js"
import { updatePlayingTime } from "./player-info.js"

const audio = document.querySelector("#audioPlayer")
const playButton = document.querySelector('.player__btn_play')
const progressBar = document.querySelector('.player__progress_filled')
const progressPoint = document.querySelector('.player__progress_point')
const progressTitle = document.querySelector('.player__progress__title')

export function addPlayerControlsActions() {
	playButton.addEventListener(
		"click",
		togglePlay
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
		}
	)

	audio.addEventListener('loadstart', () => {
		playButton.classList.remove('disabled')
		progressTitle.classList.remove('displayNone')
	})
}