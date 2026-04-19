#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
osascript - "$ROOT" <<'APPLESCRIPT'
on run argv
	set rootPath to item 1 of argv
	tell application "iTerm"
		activate
		select first window
		tell current window
			create tab with default profile
		end tell
		tell current session of current window
			split vertically with default profile
		end tell
		tell first session of current tab of current window
			write text "cd " & quoted form of rootPath & " && code ."
		end tell
		tell second session of current tab of current window
			write text "cd " & quoted form of rootPath & " && pnpm dev"
		end tell
	end tell
end run
APPLESCRIPT
