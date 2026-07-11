export function debounce(fn) {
	let timeoutId

	return function (...args) {
		clearTimeout(timeoutId)

		timeoutId = setTimeout(() => {
			fn.apply(this, args)
		}, 700)
	}
}