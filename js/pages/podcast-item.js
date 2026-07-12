import { playEpisode } from "../player/audio.js"
import { setCurrentEpisode } from "../player/player-state.js"
import { updatePlayeingEpisodeInfo, getReadableTime } from "../player/player-info.js"
import { addToPlaylist } from "../sub/playlist-storage.js"

export function createPodcastItemPage(podcast) {
	const section = document.createElement("section")
	section.classList.add("podcast-page")

	section.append(
		createPodcastInfo(podcast),
		createEpisodes(podcast)
	)

	return section
}

function createPodcastInfo(podcast) {
	const wrapper = document.createElement("div")
	wrapper.classList.add("podcast-info")

	wrapper.append(
		createPodcastImage(podcast),
		createPodcastContent(podcast)
	)

	return wrapper
}

function createPodcastImage(podcast) {
	const wrapper = document.createElement("div")
	wrapper.classList.add("podcast-info__image")

	const img = document.createElement("img")

	const image =
		podcast.image ||
		podcast.artwork

	img.src = image
		? `/api/image?url=${encodeURIComponent(image)}`
		: "/img/no-image.png"

	wrapper.append(img)

	return wrapper
}

function createPodcastContent(podcast) {
	const wrapper = document.createElement("div")
	wrapper.classList.add("podcast-info__content")

	const title = document.createElement("h2")
	title.classList.add("podcast-info__title")
	title.textContent = podcast.title

	const author = document.createElement("span")
	author.classList.add("podcast-info__author")
	author.textContent = podcast.author

	const description = document.createElement("p")
	description.classList.add("podcast-info__description")
	description.textContent = podcast.description

	wrapper.append(
		title,
		author,
		createCategories(podcast.categories),
		description
	)

	return wrapper
}

function createCategories(categories = []) {
	const wrapper = document.createElement("div")
	wrapper.classList.add("podcast-info__categories")

	categories.forEach(category => {
		const item = document.createElement("span")
		item.classList.add(
			"podcast-info__category"
		)
		item.textContent = category

		wrapper.append(item)
	})

	return wrapper
}

function createEpisodes(podcast) {
	const episodes = podcast.episodes || []
	const wrapper = document.createElement("div")
	wrapper.classList.add("episodes")

	const title = document.createElement("h2")
	title.classList.add("episodes__title")
	title.textContent = "Episodes"

	const list = document.createElement("div")
	list.classList.add("episodes__list")

	episodes.forEach(episode => {
		list.append(
			createEpisodeCard(episode, podcast)
		)
	})

	wrapper.append(
		title,
		list
	)

	return wrapper
}

function createEpisodeCard(episode, podcast) {
	const article = document.createElement("article")
	article.dataset.episodeId = episode.id
	article.classList.add(
		"episode-card"
	)

	article.append(
		createEpisodeImage(episode),
		createEpisodeContent(episode),
		createEpisodeActions(episode, podcast)
	)

	return article
}

function createEpisodeImage(episode) {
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

function createEpisodeContent(episode) {
	const wrapper = document.createElement("div")
	wrapper.classList.add(
		"episode-card__content"
	)

	const title = document.createElement("h3")
	title.classList.add(
		"episode-card__title"
	)
	title.textContent = episode.title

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
		<span>${episode.datePublishedPretty}</span>
		<span>Duration: ${getReadableTime(episode.duration)}</span>
	`

	wrapper.append(
		title,
		description,
		meta
	)

	return wrapper
}

function createEpisodeActions(episode, podcast) {
	const wrapper = document.createElement("div")
	wrapper.classList.add(
		"episode-card__actions"
	)

	const listen = document.createElement("button")
	listen.classList.add(
		"episode-card__button",
		"episode-card__button_listen"
	)
	listen.textContent = "Listen"
	listen.addEventListener('click', () => {
		setCurrentEpisode(episode, podcast)
		playEpisode(episode)
		updatePlayeingEpisodeInfo(episode, podcast)
	})

	const playlist = document.createElement("button")
	playlist.classList.add(
		"episode-card__button",
		"episode-card__button_playlist",
		"episode-playlist-button"
	)
	playlist.textContent = "Add to Playlist"

	playlist.addEventListener(
		"click",
		(event) => {

			event.stopPropagation()

			addToPlaylist(episode, podcast)

			showPlaylistSuccess(playlist)
		}
	)

	wrapper.append(
		listen,
		playlist
	)

	return wrapper
}

function showPlaylistSuccess(button) {
	const oldText = button.textContent
	button.textContent = "Added ✓"
	button.classList.add("added")

	setTimeout(() => {
		button.textContent = oldText
		button.classList.remove("added")
	}, 1200)
}