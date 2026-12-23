import {
  CoreService,
  CoreTaskRunner,
  type ICoreKernel,
  type ICoreKernelModule,
  type OverlapOptions,
  SKIPPED,
} from '@grandlinex/core';
import CronExtension from '../client/CronExtension.js';

/**
 * A service that runs {@link cronAction} at the times of a cron expression, and for every
 * event with the name {@link eventName}. An error is logged, the timer goes on.
 */
export default abstract class CronService extends CoreService<
  ICoreKernel<any>
> {
  cron: string;

  eventName: string;

  /** Longest time in milliseconds that {@link stop} waits for a running action */
  stopTimeout: number;

  private readonly runner: CoreTaskRunner;

  /**
   * @param mod module the service belongs to
   * @param cron cron expression
   * @param eventName name of the service and of its event
   * @param options what to do if the last action is still running
   */
  constructor(
    mod: ICoreKernelModule<any, any, any, any, any>,
    cron: string,
    eventName: string,
    { overlap, stopTimeout = 30_000 }: OverlapOptions = {},
  ) {
    super(eventName, mod, false);
    this.cron = cron;
    this.eventName = eventName;
    this.stopTimeout = stopTimeout;
    this.runner = new CoreTaskRunner(overlap);
    this.getKernel().on(eventName, async () => {
      if (this.forceStop) {
        this.debug(`Stopped, ignore ${eventName}`);
        return;
      }
      const result = await this.runner.run(() => this.cronAction());
      if (result === SKIPPED) {
        this.debug(`Skip ${eventName}, the last one is not finished`);
      }
    });
  }

  abstract cronAction(): Promise<void>;

  async start(): Promise<any> {
    this.forceStop = false;
    const cron = this.getExtension();
    if (cron) {
      await cron.registerCron({
        cron: this.cron,
        eventName: this.eventName,
        name: this.channel,
      });
    } else {
      this.error(
        `CronService: Cron extension not found, cannot register cron action for ${this.channel}`,
      );
    }
  }

  private getExtension(): CronExtension | null {
    try {
      return this.getKernel().getExtension<CronExtension>('cron');
    } catch {
      return null;
    }
  }

  /** Ends the timer and waits for a running action, but not longer than {@link stopTimeout} */
  async stop(): Promise<any> {
    this.forceStop = true;
    await this.getExtension()?.stopCron(this.channel);
    if (!(await this.runner.finish(this.stopTimeout))) {
      this.warn(`Still running after ${this.stopTimeout} ms, stop waiting`);
    }
  }
}
