import { addPlayerControlsActions, progressbarAction } from "./player-item.js"

export function runPlayer() {
	addPlayerControlsActions()
	progressbarAction()
}