const volumeInput = document.querySelector('.volume_input')
const audio = document.querySelector("#audioPlayer")
const volumeBtn = document.querySelector('.player__btn_volume')

function updateRange(range) {
	const percent = (range.value - range.min) / (range.max - range.min) * 100
	range.style.setProperty('--progress', `${percent}%`)
}

export function updateVolumeRange() {
	updateRange(volumeInput)
	volumeInput.addEventListener('input', () => updateRange(volumeInput))
}

export function changeVolume() {
	if (localStorage.getItem('volume')) updateVolume(+localStorage.getItem('volume'))
	updateVolumeRange()

	function updateVolume(value) {
		audio.volume = value
		volumeInput.value = value
		if (+value === 0) {
			volumeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22" width="22" height="22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5,10 9,10 13,6 13,18 9,14 5,14"/><line x1="17" y1="9" x2="21" y2="15"/><line x1="21" y1="9" x2="17" y2="15"/></svg>`
		} else {
			volumeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22" width="22" height="22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5,10 9,10 13,6 13,18 9,14 5,14"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18 6a8 8 0 0 1 0 12"/></svg>`
		}
		localStorage.setItem('volume', value)
	}

	volumeInput.addEventListener('input', () => {
		updateVolume(volumeInput.value)
	})

	volumeBtn.addEventListener('click', () => {
		if (+volumeInput.value === 0) {
			if (localStorage.getItem('lastvolume')) {
				updateVolume(+localStorage.getItem('lastvolume'))
			} else {
				updateVolume(1)
			}
		} else {
			localStorage.setItem('lastvolume', volumeInput.value)
			updateVolume(0)
		}
		updateVolumeRange()
	})
}