import { fillMainPodcastInfo } from "./create-pages.js";

export function createPodcastPage(data, title) {
	if (!Array.isArray(data)) return
	const sectionWrapper = document.createElement('section')
	sectionWrapper.classList.add('podcasts')

	sectionWrapper.append(createHeader(title))
	sectionWrapper.append(createGrid(data))

	return sectionWrapper
}

function createHeader(title) {
	const poscastsHeader = document.createElement('div')
	poscastsHeader.classList.add('podcasts__header')

	const headerTitle = document.createElement('h2')
	headerTitle.classList.add('podcasts__title')
	headerTitle.textContent = title

	poscastsHeader.append(headerTitle)

	return poscastsHeader
}

function createGrid(data) {
	const gridWrapper = document.createElement('div')
	gridWrapper.classList.add('podcasts__grid')

	data.forEach(podcast => {
		gridWrapper.append(createCard(podcast))
	})

	return gridWrapper
}

function createCard(podcast) {
	const cardWrapper = document.createElement('article')
	cardWrapper.classList.add('podcast-card')

	cardWrapper.append(createCardImage(podcast))
	cardWrapper.append(createCardContent(podcast))

	cardWrapper.addEventListener('click', () => {
		fillMainPodcastInfo(podcast.id)
	})

	return cardWrapper
}

function createCardImage(podcast) {
	const imageWrapper = document.createElement("div")
	imageWrapper.classList.add("podcast-card__image")

	const imageItem = document.createElement("img")

	const image =
		podcast.image ||
		podcast.artwork

	if (image) {
		imageItem.src = `/api/image?url=${encodeURIComponent(image)}`
	} else {
		imageItem.src = "/img/no-image.png"
	}

	imageWrapper.append(imageItem)

	return imageWrapper
}

function createCardContent(podcast) {
	const contentWrapper = document.createElement('div')
	contentWrapper.classList.add('podcast-card__content')

	contentWrapper.append(createCardContentTop(podcast))
	contentWrapper.append(createContentDescription(podcast))
	contentWrapper.append(createCardContentBottom(podcast))

	return contentWrapper
}

function createCardContentTop(podcast) {
	const contentWrapper = document.createElement('div')
	contentWrapper.classList.add('podcast-card__top')

	const title = document.createElement('h3')
	title.classList.add('podcast-card__title')
	title.textContent = podcast.title

	const author = document.createElement('span')
	author.classList.add('podcast-card__author')
	author.textContent = podcast.author

	contentWrapper.append(title)
	contentWrapper.append(author)

	return contentWrapper
}

function createContentDescription(podcast) {
	const description = document.createElement('p')
	description.classList.add('podcast-card__description')
	description.textContent = podcast.description

	return description
}

function createCardContentBottom(podcast) {
	const contentWrapper = document.createElement('div')
	contentWrapper.classList.add('podcast-card__bottom')

	const ratingWrapper = document.createElement('div')
	ratingWrapper.classList.add('podcast-card__rating')
	contentWrapper.append(ratingWrapper)

	const ratingIcon = document.createElement('span')
	ratingIcon.classList.add('podcast-card__rating_icon')
	ratingIcon.textContent = '★'
	ratingWrapper.append(ratingIcon)

	const ratingValue = document.createElement('span')
	ratingValue.classList.add('podcast-card__rating_value')
	ratingValue.textContent = podcast.trendScore
	ratingWrapper.append(ratingValue)

	const categoriesWrapper = document.createElement('div')
	categoriesWrapper.classList.add('podcast-card__categories')
	contentWrapper.append(categoriesWrapper)

	podcast.categories.forEach(category => {
		const categoryItem = document.createElement('span')
		categoryItem.classList.add('podcast-card__category')
		categoryItem.textContent = category
		categoriesWrapper.append(categoryItem)
	})

	return contentWrapper
}