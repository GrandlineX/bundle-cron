# GrandLineX Cron Bundle

> Scheduled jobs for GrandLineX

[![npm](https://img.shields.io/npm/v/@grandlinex/bundle-cron?logo=npm)](https://www.npmjs.com/package/@grandlinex/bundle-cron)
[![GitHub](https://img.shields.io/badge/GitHub-bundle--cron-181717?logo=github)](https://github.com/GrandlineX/bundle-cron)
[![License](https://img.shields.io/npm/l/@grandlinex/bundle-cron)](LICENSE)

[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-cron&metric=alert_status)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-cron)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-cron&metric=coverage)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-cron)
[![Reliability](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-cron&metric=reliability_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-cron)
[![Security](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-cron&metric=security_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-cron)
[![Maintainability](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-cron&metric=sqale_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-cron)

**[Documentation](https://www.grandlinex.com/docs/packages/bundle-cron/)** · [API reference](https://www.grandlinex.com/bundle-cron/) · [Changelog](CHANGELOG.md) · [Migration](MIGRATION.md)

Part of [GrandLineX](https://www.grandlinex.com/), a modular TypeScript framework for servers and desktop apps.

> **Version 4 is an alpha version.** Install it with the tag `alpha`, without it npm installs
> the latest stable version. All GrandLineX packages need the same major and minor version.

## Install

```sh
npm install @grandlinex/core@alpha @grandlinex/bundle-cron@alpha
```

## Usage

```typescript
import { CoreKernel } from '@grandlinex/core';
import { CronModule } from '@grandlinex/bundle-cron';

class TestKernel extends CoreKernel<any> {
  constructor(appName: string, appCode: string) {
    super({ appName, appCode });

    // ...

    /**
     * Add the module to the kernel
     */
    const cron = new CronModule(this);
    this.addModule(cron);

    /**
     * Define kernel event
     */
    this.on('test-trigger', async () => {
      console.log('test-trigger');
    });

    /**
     * Add cron timer
     */
    cron.extension.registerCron({
      name: 'test',
      cron: '0 * * * *',
      eventName: 'test-trigger',
    });
  }
}
```

Outside of the kernel class, get the extension with
`kernel.getExtension<CronExtension>('cron')`.

## Cron service

A `CronService` registers its own timer and runs `cronAction()`:

```typescript
import { CronService } from '@grandlinex/bundle-cron';

class CleanupService extends CronService {
  constructor(module: CleanupModule) {
    super(module, '0 * * * *', 'cleanup');
  }

  async cronAction() {
    this.log('Cleaning up');
  }
}

// In the constructor of the module:
this.addService(new CleanupService(this));
```

If an action can take longer than the time until the next one, decide what happens then:

```typescript
super(module, '* * * * *', 'cleanup', { overlap: 'skip' });
```

`allow` starts it anyway (default), `skip` leaves it out, `queue` runs it afterwards.

## License

[BSD-3-Clause](LICENSE)
