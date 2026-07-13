const express = require("express")

const router = express.Router()

const { getTrendingPodcasts } = require("../services/podcastIndex")


router.get("/", async (req, res) => {
	try {
		const podcasts = await getTrendingPodcasts()

		res.json(podcasts)

	} catch (error) {
		console.error(error)

		res.status(500).json({
			message: "Failed to load trending podcasts"
		})
	}
})


module.exports = router