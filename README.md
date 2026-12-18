# YouTube No Playlist!

![Rose play icon with a folded corner](icons/96.png)

Open a single YouTube video in a new tab while keeping the playlist open in the original tab.

[Install from the Chrome Web Store](https://chromewebstore.google.com/detail/youtube-no-playlist/fadenkooahogjaiicjjgpbinafjopeom)

## How to use it

1. Right-click a video title or thumbnail in a YouTube playlist.
2. Choose **Play without playlist**.

The command appears on `www.youtube.com/watch` links with a `list` parameter.
It removes `list` and `index` from the new tab’s URL and keeps other parameters,
including the start time. It doesn't change your YouTube autoplay setting.

## Privacy

The extension uses the `contextMenus` permission to add the right-click command.
It processes the selected link locally and doesn't collect or store browsing data.

## Local installation

1. Download or clone the [source](https://github.com/navin09/cr-youtube-no-playlist).
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.

No build is required. After editing the extension, click **Reload** on its card.

## Build and verify

The release workflow uses Make, Node.js, Bash, `zip`, and `unzip`.

| Command | Purpose |
| --- | --- |
| `make` or `make help` | Show available commands. |
| `make check` | Check JavaScript syntax and parse the manifest and locale files. |
| `make build` or `make pack` | Run checks and create `dist/cx-youtube-no-playlist-YYYYMMDD.zip`. |
| `make verify` | Test the integrity of today's ZIP. |
| `make clean` | Remove today's ZIP. |

See the [changelog](https://github.com/navin09/cr-youtube-no-playlist/blob/HEAD/CHANGELOG.md) for release notes.

## Credits and licence

Thanks to [Klemens Schölhorn](https://klemens.schoelhorn.eu/) for the
[original Firefox extension](https://github.com/klemens/ff-youtube-no-playlist).
This Chrome port by [Navin](https://github.com/navin09) is licensed under the [GPLv3](LICENSE).

This extension is independently developed and is not affiliated with, endorsed by, or sponsored by YouTube or Google LLC.
