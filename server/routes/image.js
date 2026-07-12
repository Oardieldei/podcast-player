const express = require("express")
const path = require("path")

const router = express.Router()

router.get("/", async (req, res) => {
	const imageUrl = req.query.url

	if (!imageUrl) {
		return res.sendFile("no-image.png", {
			root: "public/img"
		})
	}

	try {
		const response = await fetch(imageUrl)

		if (!response.ok) {
			throw new Error()
		}

		res.set(
			"Content-Type",
			response.headers.get("content-type") || "image/jpeg"
		)

		const arrayBuffer = await response.arrayBuffer()

		res.send(Buffer.from(arrayBuffer))
	}
	catch {
		res.sendFile(
			path.join(__dirname, "../../img/no-image.png")
		)
	}
})

module.exports = router