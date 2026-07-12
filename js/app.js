import { volumeActions } from "./header/volume.js"
import { fillMainPodcastTranding } from "./pages/create-pages.js"
import { addLogoActions } from "./header/logo-actions.js"
import { addSearchActions } from "./header/search.js"
import { runPlayer } from "./player/player.js"
import { addPlaylistActions } from "./header/playlist.js"

export async function runApp() {
	volumeActions()
	fillMainPodcastTranding()
	addLogoActions()
	addSearchActions()
	addPlaylistActions()
	runPlayer()
}