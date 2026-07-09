function updateRange(range) {
	const percent = (range.value - range.min) / (range.max - range.min) * 100
	range.style.setProperty('--progress', `${percent}%`)
}

export function updateVolumeRange() {
	const volumeInput = document.querySelector('.volume_input')
	updateRange(volumeInput)
	volumeInput.addEventListener('input', () => updateRange(volumeInput))
}