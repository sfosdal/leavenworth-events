# Leavenworth Events

Event feed and calendar for Leavenworth, Washington: the festivals and the
gazebo in Front Street Park (Village of Lights, Maifest, Oktoberfest), the
Leavenworth Festhalle, Icicle Creek Center for the Arts (the Snowy Owl
Theater, Canyon Wren Recital Hall and the Meadow Stage) and the Wenatchee
River Institute's Red Barn, the Leavenworth Summer Theater (its musicals at the
Ski Hill Amphitheater, read from its own Tickets page) and Town Toyota Center in
Wenatchee (~22 mi, read from the arena's own all-events list), with the
Wenatchee Wild and the Seattle clubs in a Teams view. The site opens on Show
All; Big Crowds stays a button.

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
- **The Leavenworth Summer Theater's Tickets page** (leavenworthsummertheater.org/tickets):
  the season's performance dates per show, one row each at the printed clock
  (`parseSeasonDates` in scripts/sources.mjs). Both musicals play the Ski Hill
  Amphitheater.
- **Town Toyota Center's own events list** (towntoyotacenter.com, the home
  page's all-events panel, paged with `?page_number=`; tickets are sold
  through Showpass): every event at the arena, the Wild's home games among
  them (`parseShowpassPanel`). The venue is `area: 'town'`, ~22 mi away.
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
