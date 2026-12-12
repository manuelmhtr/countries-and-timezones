import {afterEach, beforeEach, describe, it, expect, vi} from 'vitest';
import buildTimezone from '../../src/build-timezone';
import {timezones} from '../../src/data.json';

vi.mock('../../src/build-timezone.js', {spy: true});

const totalTimezones = Object.keys(timezones).length;

describe('Timezones cache', () => {
  let ct: typeof import('../../src');

  beforeEach(async () => {
    ct = await import('../../src');
  });

  afterEach(() => {
    vi.resetModules();
    vi.resetAllMocks();
  });

  it('should call "buildTimezone" once when requesting a single timezone', () => {
    ct.getTimezone('America/New_York');
    expect(buildTimezone).toHaveBeenCalledTimes(1);
  });

  it('should call "buildTimezone" once when requesting the same timezone multiple times', () => {
    ct.getTimezone('America/New_York');
    ct.getTimezone('America/New_York');
    expect(buildTimezone).toHaveBeenCalledTimes(1);
  });

  it('should call "buildTimezone" method once for each timezone when requesting all', () => {
    ct.getAllTimezones();
    expect(buildTimezone).toHaveBeenCalledTimes(totalTimezones);
  });

  it('should cache all timezones to minimize "buildTimezone" calls', () => {
    ct.getAllTimezones();
    ct.getAllTimezones();
    expect(buildTimezone).toHaveBeenCalledTimes(totalTimezones);
  });

  it('should cache timezones incrementally', () => {
    ct.getTimezone('America/New_York');
    expect(buildTimezone).toHaveBeenCalledTimes(1);
    ct.getTimezone('America/New_York');
    expect(buildTimezone).toHaveBeenCalledTimes(1);
    ct.getTimezone('UTC');
    expect(buildTimezone).toHaveBeenCalledTimes(2);
    ct.getAllTimezones();
    expect(buildTimezone).toHaveBeenCalledTimes(totalTimezones);
    ct.getTimezone('America/New_York');
    expect(buildTimezone).toHaveBeenCalledTimes(totalTimezones);
    ct.getAllTimezones();
    expect(buildTimezone).toHaveBeenCalledTimes(totalTimezones);
  });

  it('should not walk the timezones data again once all timezones are cached', async () => {
    const {default: data} = await import('../../src/data.json');
    ct.getAllTimezones();
    const keys = vi.spyOn(Object, 'keys');
    ct.getAllTimezones();
    ct.getAllTimezones({deprecated: true});
    const walks = keys.mock.calls.filter(
      ([object]) => object === data.timezones,
    ).length;
    keys.mockRestore();
    expect(walks).toBe(0);
  });
});
