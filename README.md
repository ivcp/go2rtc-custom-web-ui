# go2rtc custom dark UI

A modern, minimal dark interface for the go2rtc web UI. It keeps the existing
functionality and is delivered as a self-contained `www/` folder that can be
dropped into an existing go2rtc installation.

Tested with **go2rtc v1.11.0**.

## Requirements

The stock go2rtc binary serves its UI from embedded files. Replacing a `www`
folder on disk only works when go2rtc is told to serve the UI from that folder
using `api.static_dir`.

You need:

- go2rtc v1.11.0.
- A filesystem deployment where `api.static_dir` can be configured. Managed
  installations that do not expose this option, such as some add-ons, cannot
  use this drop-in method.

## Install

1. Copy the contents of the `www/` folder in this repository into a folder
   that go2rtc can read, for example `/opt/go2rtc/www`.
2. Add `static_dir` to your existing `go2rtc.yaml`:

   ```yaml
   api:
     listen: ":1984"          # keep your existing value
     static_dir: /opt/go2rtc/www
   ```

   Use the full path to the folder from step 1. If the path is wrong, go2rtc
   does not fall back to its built-in UI.

3. Restart go2rtc once. The new interface is now served from disk.

Docker example: mount the folder into the container and point `static_dir` at
the mounted path.

```yaml
services:
  go2rtc:
    volumes:
      - ./go2rtc.yaml:/config/go2rtc.yaml
      - ./www:/config/www:ro
```

```yaml
# go2rtc.yaml
api:
  listen: ":1984"
  static_dir: /config/www
```

## Updating

After the one-time setup above, replace the files in the configured static
folder with a newer copy of `www/`. go2rtc reads static files from disk, so no
restart or rebuild is required. Refresh the browser afterwards.

Only the runtime files need to be copied. Do not copy `.git`, tests or other
development files into the served folder; everything inside `static_dir` is
publicly accessible.

The stylesheet is referenced as `styles.css?v=1`. When changing the stylesheet
for a release, bump that number in all HTML pages so browsers do not keep using
a cached copy after an update.

## Project layout

```text
www/                  Clean release folder; this is what users replace
  *.html
  main.js             Shared navigation and active-page state
  video-rtc.js        Upstream playback engine (unchanged)
  video-stream.js     Upstream stream element (unchanged)
  schema.json         Config editor schema (unchanged)
  styles.css          Custom dark theme
tests/
  video-rtc.test.mjs  Upstream player tests
docs/
  upstream-www.md     Snapshot of the upstream www README
static.go             Upstream embed source; not used with static_dir
```

The standalone WebRTC and HLS viewers (`webrtc.html`, `webrtc-mic.html`,
`webrtc-sync.html`, `hls.html`) are unchanged. `stream.html` keeps the custom
multi-stream grid layout; its shared navigation is styled by `styles.css`.

## Theme and behaviour

- Dark theme only, with no external fonts, frameworks or build step. Existing
  CDN dependencies for Monaco, vis-network, hls.js, js-yaml and HomeKit QR
  remain as they were.
- All API calls, URL parameters, polling intervals, prompts, dialogs and
  mutation behaviour are unchanged.
- `config.html` forces Monaco's dark theme to match the rest of the UI.
- `net.html` applies custom node and edge colours after parsing the graph data.

## Maintenance and upstream updates

This is a visual fork of the upstream `www/` folder, pinned against go2rtc
v1.11.0. When updating for a newer go2rtc release:

1. Compare the upstream `www/` changes for the new release.
2. Copy upstream-owned files directly:
   - `video-rtc.js`
   - `video-stream.js`
   - `tests/video-rtc.test.mjs`
   - standalone viewers (`webrtc*.html`, `hls.html`)
   - `schema.json`
3. Manually port functional changes from upstream admin pages into the
   equivalent files in `www/`. Do not overwrite the custom page markup or
   stylesheet wholesale.
4. Retain the custom multi-stream grid in `stream.html` and port relevant
   upstream changes around it.
5. Update `README.md`, the tested version and `docs/upstream-www.md` as needed.
6. Re-run the interaction checks for every page, then test from a clean folder
   configured through `api.static_dir`.

Custom-owned files are `styles.css`, `main.js`, the admin pages
(`index.html`, `add.html`, `config.html`, `log.html`, `links.html`, `net.html`)
and the navigation integration in `stream.html`. Changes to inline scripts in
those pages are visual-only hooks such as generated class names.
