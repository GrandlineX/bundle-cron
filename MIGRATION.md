# Migration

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
