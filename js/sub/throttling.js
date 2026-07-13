export function throttle(fn) {
	let isThrottled = false
	let savedArgs = null
	let savedThis = null

	return function (...args) {
		if (isThrottled) {
			savedArgs = args;
			savedThis = this;
			return;
		}

		fn.apply(this, args)
		isThrottled = true

		setTimeout(() => {
			isThrottled = false

			if (savedArgs) {
				const args = savedArgs
				const context = savedThis

				savedArgs = null
				savedThis = null

				fn.apply(context, args)
			}
		}, 1000)
	}
}