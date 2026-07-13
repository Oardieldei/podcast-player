import { fillMainPlaylist } from "../pages/create-pages.js"


export function addPlaylistActions() {
	const playlistButton = document.querySelector(".playlist")

	playlistButton.addEventListener("click", () => {
		fillMainPlaylist()
	})
}