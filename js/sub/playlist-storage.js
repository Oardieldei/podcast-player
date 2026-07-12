const PLAYLIST_KEY = "podcast-playlist"

export function getPlaylist() {
	const playlist =
		localStorage.getItem(
			PLAYLIST_KEY
		)
	if (!playlist) {
		return []
	}
	try {
		const parsed =
			JSON.parse(
				playlist
			)
		if (!Array.isArray(parsed)) {
			return []
		}
		return parsed
	} catch {
		return []
	}
}

export function savePlaylist(
	playlist
) {
	localStorage.setItem(
		PLAYLIST_KEY,
		JSON.stringify(
			playlist
		)
	)
}

export function addToPlaylist(
	episode,
	podcast
) {
	if (!episode) {
		return
	}

	const playlist =
		getPlaylist()

	const exists =
		playlist.some(
			item =>
				item?.episode?.id === episode.id
		)

	if (exists) {
		return false
	}

	playlist.push({
		episode,
		podcast: podcast ?? null
	})

	savePlaylist(
		playlist
	)

	return true
}

export function removeFromPlaylist(
	id
) {
	const playlist =
		getPlaylist()
			.filter(
				item =>
					item?.episode?.id !== id
			)

	savePlaylist(
		playlist
	)
}

export function isInPlaylist(
	id
) {
	const playlist =
		getPlaylist()

	return playlist.some(
		item =>
			item?.episode?.id === id
	)
}