export function highlightEpisode(episodeId) {
	const card = document.querySelector(
		`[data-episode-id="${episodeId}"]`
	)

	if (!card) return

	card.scrollIntoView({
		behavior: "smooth",
		block: "center"
	})
	setTimeout(() => {
		card.classList.add("episode-card_active")
		setTimeout(() => {
			card.classList.remove("episode-card_active")
		}, 1500)
	}, 300)
}