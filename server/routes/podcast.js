const express = require("express")

const router = express.Router()

const { getPodcastDetails } = require("../services/podcastIndex")

router.get("/:id", async (req, res) => {

	try {

		const podcast = await getPodcastDetails(req.params.id)

		res.json(podcast)


	} catch(error) {

		console.error(error)

		res.status(500).json({
			message: "Failed to load podcast"
		})
	}
})


module.exports = router