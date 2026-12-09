# Leavenworth Events

Event feed and calendar for Leavenworth, Washington: the festivals and the
gazebo in Front Street Park (Village of Lights, Maifest, Oktoberfest), the
Leavenworth Festhalle, Icicle Creek Center for the Arts (the Snowy Owl
Theater, Canyon Wren Recital Hall and the Meadow Stage) and the Wenatchee
River Institute's Red Barn, with the Wenatchee Wild and the Seattle clubs in
a Teams view.

To be published at **https://leavenworth.here.events/** (GitHub Pages, built
by the Actions workflow once a day at noon Pacific).

Everything that makes this Leavenworth's is `site/city.js` (every team,
venue, type, default, share-code registry and string), `site/index.html` and
the other pages, `scripts/fetch-events.mjs`, `outlook.json`, `channels.json`,
the manifest and icons. Everything else is here-core's, copied in by its sync.

## Sources

- **The Leavenworth Chamber of Commerce's events calendar** (leavenworth.org,
  The Events Calendar REST, `scripts/feeds.mjs` kind `tribe`), read venue by
  venue through its `venue=` filter. Workshops, classes, daily attractions
  and photo sessions are left out per venue (`drop`, `maxRepeat`).
- **Seasons**: the WHL's HockeyTech feed for the Wenatchee Wild, ESPN, MLB and
  the NHL for the Seattle clubs (Teams view only: their grounds are not
  venues here).

## Build

```
cp .env.example .env
ALLOW_NO_ARCHIVE=1 node scripts/fetch-events.mjs
node --test scripts/*.test.mjs
python3 -m http.server 8000 --directory site
```

`ALLOW_NO_ARCHIVE=1` is only for the first build, before the `archive`
branch exists; in CI the workflow sets it as a repository variable until the
first run has pushed the archive, then it is deleted.

## Sister sites

here-core (github.com/sfosdal/here-core) is the source of truth for the
shared files. See its README for the pipeline, the share codes and the Teams
view.
