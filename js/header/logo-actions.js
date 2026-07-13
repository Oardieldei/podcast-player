import { throttle } from "../sub/throttling.js"
import { fillMainPodcastTranding } from "../pages/create-pages.js"

export function addLogoActions() {
	const logoItem = document.querySelector('.logo')

	const logoAction = throttle(() => {
		fillMainPodcastTranding()
	})

	logoItem.addEventListener('click', logoAction)
}