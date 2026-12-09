#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://leavenworth.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/leavenworth-events/archive/events-archive.json',
});
