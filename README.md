# go2rtc custom web UI

A modern, minimal-style dark/light web interface for [go2rtc](https://github.com/AlexxIT/go2rtc),
delivered as a self-contained `www/` folder.

![go2rtc custom UI home page with sample stream names](docs/screenshot.png)

This is an unofficial community UI and is not part of the go2rtc project.
go2rtc and its player code belong to the go2rtc authors.

Tested with **go2rtc v1.11.0**.

## Install

**Requirements:** go2rtc v1.11.0 and a deployment where `api.static_dir` can be
set. Managed installations that do not expose this option cannot use this
drop-in UI.

1. Copy the `www/` folder to a location go2rtc can read, for example
   `/opt/go2rtc/www`.
2. Add `static_dir` to the existing `api` section of `go2rtc.yaml`:

   ```yaml
   api:
     static_dir: /opt/go2rtc/www
   ```

   Keep your other `api` settings. The path must be correct: go2rtc does not
   fall back to its built-in UI if the folder is missing.

3. Restart go2rtc once and open the web UI.

### Docker

Mount the folder into the container and point `static_dir` at the mount:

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
  static_dir: /config/www
```

## Stream tiling

`stream.html` can show several streams together in a responsive, centered grid
of aspect-correct tiles. Add one `src` parameter per stream:

```text
stream.html?src=front-door&src=driveway&src=backyard&src=garden
```

![Four synthetic demo streams tiled in a 2x2 grid](docs/tiling.png)

## Update

Replace the files in the configured static folder with a newer copy of `www/`,
including its `fonts/` directory. No rebuild or restart is needed; refresh the
browser. Only copy `www/` into the served location. Everything inside
`static_dir` is publicly accessible.

## Notes

- Toggle between dark and light themes from the top navigation. The preference
  is saved in `localStorage`.
- Inter and JetBrains Mono are bundled locally under `www/fonts/`
- Files taken from upstream go2rtc are left unchanged where possible. The
  upstream `www/` README snapshot is in `docs/upstream-www.md`.
