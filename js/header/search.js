import { debounce } from "../sub/debounce.js"
import { fillMainPodcastSearch } from "../pages/create-pages.js"

export function addSearchActions() {
	const searchItem = document.querySelector(".search")

	const searchAction = debounce(() => {
		fillMainPodcastSearch(searchItem.value)
	})

	searchItem.addEventListener("input", searchAction)
}