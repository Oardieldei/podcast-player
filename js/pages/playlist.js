import {
	getPlaylist,
	removeFromPlaylist
} from "../sub/playlist-storage.js"
import {
	playEpisode
} from "../player/audio.js"
import {
	setCurrentEpisode
} from "../player/player-state.js"
import {
	updatePlayeingEpisodeInfo
} from "../player/player-info.js"
import {
	fillMainPlaylist
} from "./create-pages.js"

export function createPlaylistPage() {
	const wrapper = document.createElement("section")
	wrapper.classList.add("playlist-page")

	const title = document.createElement("h2")
	title.classList.add("playlist-page__title")
	title.textContent = "Playlist"

	const list = document.createElement("div")
	list.classList.add("playlist-page__list")

	const playlist = getPlaylist()

	if (playlist.length === 0) {
		const empty = document.createElement("div")
		empty.classList.add(
			"playlist-page__empty"
		)
		empty.textContent =
			"Your playlist is empty"
		list.append(empty)
	} else {
		playlist.forEach(
			item => {

				if (!item?.episode) {
					return
				}

				list.append(
					createPlaylistEpisodeCard(
						item.episode,
						item.podcast
					)
				)
			}
		)
	}

	wrapper.append(
		title,
		list
	)

	return wrapper
}

function createPlaylistEpisodeCard(episode, podcast) {
	const article = document.createElement("article")
	article.classList.add(
		"episode-card"
	)

	article.dataset.episodeId =
		episode.id

	article.append(
		createImage(episode),
		createContent(episode),
		createActions(episode, podcast)
	)

	return article
}

function createImage(episode) {
	const wrapper = document.createElement("div")
	wrapper.classList.add(
		"episode-card__image"
	)

	const img = document.createElement("img")

	const image =
		episode.image ||
		episode.feedImage

	img.src = image
		? `/api/image?url=${encodeURIComponent(image)}`
		: "/img/no-image.png"

	wrapper.append(img)

	return wrapper
}

function createContent(episode) {
	const wrapper = document.createElement("div")
	wrapper.classList.add(
		"episode-card__content"
	)

	const title = document.createElement("h3")
	title.classList.add(
		"episode-card__title"
	)
	title.textContent =
		episode.title

	const description = document.createElement("p")
	description.classList.add(
		"episode-card__description"
	)
	description.textContent =
		episode.description

	const meta = document.createElement("div")
	meta.classList.add(
		"episode-card__meta"
	)

	meta.innerHTML = `
		<span>
			${episode.datePublishedPretty || ""}
		</span>
		<span>
			Duration: ${episode.duration || 0}
		</span>
	`

	wrapper.append(
		title,
		description,
		meta
	)

	return wrapper
}

function createActions(episode, podcast) {
	const wrapper = document.createElement("div")
	wrapper.classList.add(
		"episode-card__actions"
	)

	const listen = document.createElement("button")
	listen.classList.add(
		"episode-card__button",
		"episode-card__button_listen"
	)
	listen.textContent =
		"Listen"

	listen.addEventListener(
		"click",
		() => {
			setCurrentEpisode(
				episode,
				podcast
			)
			playEpisode(
				episode
			)
			updatePlayeingEpisodeInfo(
				episode,
				podcast
			)
		}
	)

	const remove = document.createElement("button")
	remove.classList.add(
		"episode-card__button",
		"episode-card__button_playlist"
	)
	remove.textContent =
		"Remove from Playlist"

	remove.addEventListener(
		"click",
		() => {
			removeFromPlaylist(
				episode.id
			)

			fillMainPlaylist()
		}
	)

	wrapper.append(
		listen,
		remove
	)

	return wrapper
}