require("dotenv").config()

const express = require("express")
const path = require("path")

const app = express()

const trendingRouter = require("./routes/trending")
const searchRouter = require("./routes/search")
const podcastRouter = require("./routes/podcast")
const imageRouter = require("./routes/image")

app.use(express.static(path.join(__dirname, "..")))

app.use("/api/trending", trendingRouter)
app.use("/api/search", searchRouter)
app.use("/api/podcast", podcastRouter)
app.use("/api/image", imageRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
	console.log(`Server started on port ${PORT}`)
})