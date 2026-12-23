import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  CoreKernelModule,
  type ICoreKernel,
  type OverlapOptions,
} from '@grandlinex/core';
import { TestKernel } from '@grandlinex/core/dev';
import { CronModule, CronService } from '../src/index.js';

class Mod extends CoreKernelModule<ICoreKernel<any>, null, null, null, null> {
  async initModule(): Promise<void> {
    this.debug('init');
  }
}

class Job extends CronService {
  runs = 0;

  active = 0;

  most = 0;

  duration = 5;

  fails = false;

  constructor(mod: Mod, options?: OverlapOptions) {
    super(mod, '* * * * * *', 'job', options);
  }

  async cronAction() {
    this.runs += 1;
    this.active += 1;
    this.most = Math.max(this.most, this.active);
    await new Promise((resolve) => {
      setTimeout(resolve, this.duration);
    });
    this.active -= 1;
    if (this.fails) {
      throw new Error('broken');
    }
  }
}

let cronModule: CronModule;

async function create(options?: OverlapOptions) {
  const kernel = new TestKernel('TestKernel', 'tkernel', import.meta.dirname);
  cronModule = new CronModule(kernel);
  const mod = new Mod('jobs', kernel);
  const job = new Job(mod, options);
  mod.addService(job);
  await cronModule.extension.start();
  await mod.register();
  return { kernel, mod, job };
}

afterEach(async () => {
  await cronModule.extension.stop();
});

describe('CronService', () => {
  test('goes on after an error', async () => {
    const { job } = await create({ overlap: 'skip' });
    job.fails = true;
    await vi.waitFor(() => expect(job.runs).toBeGreaterThan(1), 5000);
    await job.stop();
  });

  test('stop ends the timer, a start begins again', async () => {
    const { kernel, mod, job } = await create();
    await vi.waitFor(() => expect(job.runs).toBe(1), 3000);
    job.duration = 100;
    const action = kernel.triggerEvent('job');
    expect(await mod.stopService('job')).toBe(job);
    expect(job.active).toBe(0);
    await action;
    const { runs } = job;
    await kernel.triggerEvent('job');
    await new Promise((resolve) => {
      setTimeout(resolve, 1100);
    });
    expect(job.runs).toBe(runs);
    expect(await mod.startService('job')).toBe(job);
    await vi.waitFor(() => expect(job.runs).toBeGreaterThan(runs), 3000);
    await mod.stopService('job');
  });

  test('skip and queue never run two actions at once', async () => {
    const skip = await create({ overlap: 'skip' });
    const go = (kernel: TestKernel) =>
      Promise.all([1, 2, 3].map(() => kernel.triggerEvent('job')));
    await go(skip.kernel);
    expect(skip.job.most).toBe(1);
    await skip.job.stop();
    await cronModule.extension.stop();

    const queue = await create({ overlap: 'queue' });
    await go(queue.kernel);
    expect(queue.job.most).toBe(1);
    expect(queue.job.runs).toBeGreaterThanOrEqual(3);
    await queue.job.stop();
  });

  test('a timer can be removed before the start', async () => {
    const kernel = new TestKernel('TestKernel', 'tkernel', import.meta.dirname);
    cronModule = new CronModule(kernel);
    const { extension } = cronModule;
    const seen = vi.fn();
    kernel.on('early', async () => seen());
    await extension.registerCron({
      name: 'early',
      cron: '* * * * * *',
      eventName: 'early',
    });
    expect(await extension.stopCron('early')).toBe(true);
    expect(await extension.stopCron('early')).toBe(false);
    await extension.start();
    await new Promise((resolve) => {
      setTimeout(resolve, 1100);
    });
    expect(seen).not.toHaveBeenCalled();
  });

  test('a second timer with the same name replaces the first one', async () => {
    const { kernel } = await create();
    const { extension } = cronModule;
    const first = vi.fn();
    const second = vi.fn();
    kernel.on('first', async () => first());
    kernel.on('second', async () => second());
    const timer = { name: 'same', cron: '* * * * * *' };
    await extension.registerCron({ ...timer, eventName: 'first' });
    await extension.registerCron({ ...timer, eventName: 'second' });
    await vi.waitFor(() => expect(second).toHaveBeenCalled(), 3000);
    expect(first).not.toHaveBeenCalled();
  });
});
