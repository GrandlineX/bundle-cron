# Migration

## From 3.0 to 4.0

Update `@grandlinex/core` to 4.0.0 as well. The changes of `core` apply as well, see its
[MIGRATION.md](https://github.com/GrandlineX/core/blob/HEAD/MIGRATION.md).

### `stop()` ends the timer

`stop()` and `stopService` really stop a `CronService`: its timer ends and its event is
ignored until it is started again. A `stop()` of your own has to call `super.stop()`.

### Names of timers

A timer replaces an existing one with the same `name`. Give every timer its own name.

## From 2.0 to 3.0

Update `@grandlinex/core` to 3.0.0 as well. The changes of `core` apply as well, see its
[MIGRATION.md](https://github.com/GrandlineX/core/blob/HEAD/MIGRATION.md).

### Named imports only

```ts
// Before
import CronModule from '@grandlinex/bundle-cron';

// After
import { CronModule } from '@grandlinex/bundle-cron';
```

## From 1.3 to 2.0

Only the required version of `core` changed.
