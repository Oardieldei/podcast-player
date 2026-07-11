const express = require("express")

const router = express.Router()

const { searchPodcasts } = require("../services/podcastIndex")


router.get("/", async (req, res) => {

	try {
		const query = req.query.q

		if (!query) {
			return res.status(400).json({
				message: "Search query is required"
			})
		}


		const podcasts = await searchPodcasts(query)

		res.json(podcasts)


	} catch (error) {
		console.error(error)

		res.status(500).json({
			message: "Search failed"
		})
	}
})


module.exports = router