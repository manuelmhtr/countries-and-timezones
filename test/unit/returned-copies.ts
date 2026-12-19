import {describe, it, expect} from 'vitest';
import * as ct from '../../src';

describe('Returned values do not share state with the cache', () => {
  it('should not let changes to a country leak into later calls', () => {
    const country = ct.getCountry('DE');
    const before = [...country.timezones];
    (country.timezones as string[]).push('Fake/Zone');
    expect(ct.getCountry('DE').timezones).toEqual(before);
    expect(ct.getAllCountries().DE.timezones).toEqual(before);
  });

  it('should not let changes to a timezone leak into later calls', () => {
    const original = structuredClone(ct.getTimezone('Asia/Tokyo'));
    const timezone = ct.getTimezone('Asia/Tokyo');
    timezone.countries.length = 0;
    timezone.utcOffset = 0;
    expect(ct.getTimezone('Asia/Tokyo')).toEqual(original);
    expect(ct.getCountryForTimezone('Asia/Tokyo')?.id).toBe('JP');
  });

  it('should not return the internal cache from getAllTimezones', () => {
    const tokyo = structuredClone(ct.getTimezone('Asia/Tokyo'));
    for (const options of [{}, {deprecated: true}]) {
      const all = ct.getAllTimezones(options) as Record<
        string,
        ct.Timezone | undefined
      >;
      delete all['Europe/Berlin'];
      all['Asia/Tokyo']!.countries.length = 0;
    }

    expect(ct.getAllTimezones({deprecated: true})['Europe/Berlin']).toEqual(
      ct.getTimezone('Europe/Berlin'),
    );
    expect(ct.getAllTimezones()['Asia/Tokyo']).toEqual(tokyo);
  });

  it('should not let changes to getTimezonesForCountry results leak', () => {
    const tokyo = structuredClone(ct.getTimezone('Asia/Tokyo'));
    const [timezone] = ct.getTimezonesForCountry('JP');
    timezone.countries.push('MX');
    expect(ct.getTimezone('Asia/Tokyo')).toEqual(tokyo);
  });
});

describe('getAllTimezones key order', () => {
  it('should follow the data order whatever was requested first', async () => {
    const {default: data} = await import('../../src/data.json');
    ct.getTimezone('Asia/Tokyo');
    expect(Object.keys(ct.getAllTimezones({deprecated: true}))).toEqual(
      Object.keys(data.timezones),
    );
  });
});
