<h1 align="center">
  <img src=".github/banner.svg" alt="countries-and-timezones" width="880">
</h1>

[![Tests](https://github.com/manuelmhtr/countries-and-timezones/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/manuelmhtr/countries-and-timezones/actions/workflows/tests.yml)
![NPM Downloads](https://img.shields.io/npm/dm/countries-and-timezones)
![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat)

> Look up countries and their timezones, and timezones and their countries. Small, dependency-free, and kept up to date with the [IANA Time Zone Database](https://www.iana.org/time-zones).

**[Try the live demo →](https://manuelmhtr.github.io/countries-and-timezones/)**

```javascript
import ct from "countries-and-timezones";

ct.getCountry("DE");
// { id: 'DE', name: 'Germany', timezones: [ 'Europe/Berlin', 'Europe/Zurich' ] }

ct.getCountryForTimezone("Asia/Tokyo").name;
// 'Japan'
```

- **Complete:** 248 countries and every timezone in the IANA database.
- **Small:** about 10 kB gzipped, with no dependencies.
- **Typed:** TypeScript types included. Country codes and timezone names are checked at compile time.
- **Works everywhere:** Node.js (ESM and CommonJS) and browsers.

## Contents

- [Installation](#installation)
- [Quick start](#quick-start)
- [API](#api)
- [Data models](#data-models)
- [Deprecated timezones](#deprecated-timezones)
- [TypeScript](#typescript)
- [Limitations](#limitations)

## Installation

```bash
npm install countries-and-timezones
```

Or load it in the browser from a CDN. The script defines a global variable named `ct`:

```html
<script src="https://cdn.jsdelivr.net/gh/manuelmhtr/countries-and-timezones@v3.13.0/dist/index.min.js"></script>
<script>
  console.log(ct.getCountry("MX").name); // 'Mexico'
</script>
```

Replace `v3.13.0` with `latest` to always get the newest version.

## Quick start

```javascript
// ES modules
import ct from "countries-and-timezones";
// or import only what you need:
import { getCountry, getTimezone } from "countries-and-timezones";

// CommonJS
const ct = require("countries-and-timezones");
```

```javascript
// Which timezones does Chile use?
ct.getTimezonesForCountry("CL").map((tz) => tz.name);
// [ 'America/Coyhaique', 'America/Punta_Arenas', 'America/Santiago', 'Pacific/Easter' ]

// What is the UTC offset of India?
ct.getTimezone("Asia/Kolkata").utcOffsetStr;
// '+05:30'

// Is this a valid timezone? (unknown names return null)
ct.getTimezone("Mars/Olympus_Mons");
// null
```

## API

| Function                                                                          | Returns                                   |
| --------------------------------------------------------------------------------- | ----------------------------------------- |
| [`getCountry(id, options?)`](#getcountryid-options)                               | One country, or `null`                    |
| [`getTimezone(name)`](#gettimezonename)                                           | One timezone, or `null`                   |
| [`getAllCountries(options?)`](#getallcountriesoptions)                            | All countries, keyed by code              |
| [`getAllTimezones(options?)`](#getalltimezonesoptions)                            | All timezones, keyed by name              |
| [`getTimezonesForCountry(id, options?)`](#gettimezonesforcountryid-options)       | The timezones of a country, or `null`     |
| [`getCountriesForTimezone(name, options?)`](#getcountriesfortimezonename-options) | The countries that use a timezone         |
| [`getCountryForTimezone(name, options?)`](#getcountryfortimezonename-options)     | The main country of a timezone, or `null` |

Every function returns a fresh copy, so you can change the result without affecting later calls.

### Options

Functions that accept `options` take one setting:

| Option       | Type    | Default | Description                                                                                        |
| ------------ | ------- | ------- | -------------------------------------------------------------------------------------------------- |
| `deprecated` | boolean | `false` | Include [deprecated timezones](#deprecated-timezones) in the result. By default they are left out. |

### `getCountry(id, options?)`

Returns the country with the given [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code, or `null` if there is none.

```javascript
ct.getCountry("DE");
// { id: 'DE', name: 'Germany', timezones: [ 'Europe/Berlin', 'Europe/Zurich' ] }

ct.getCountry("DE", { deprecated: true });
// { id: 'DE', name: 'Germany', timezones: [ 'Europe/Berlin', 'Europe/Busingen', 'Europe/Zurich' ] }
```

### `getTimezone(name)`

Returns the timezone with the given [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones), or `null` if there is none. Deprecated timezones are always found by name.

```javascript
ct.getTimezone("America/Los_Angeles");
// {
//   name: 'America/Los_Angeles',
//   countries: [ 'US' ],
//   utcOffset: -480,
//   utcOffsetStr: '-08:00',
//   dstOffset: -420,
//   dstOffsetStr: '-07:00',
//   aliasOf: null
// }
```

### `getAllCountries(options?)`

Returns an object with every country, keyed by country code.

```javascript
ct.getAllCountries();
// {
//   AD: { id: 'AD', name: 'Andorra', timezones: [ 'Europe/Andorra' ] },
//   AE: { id: 'AE', name: 'United Arab Emirates', timezones: [ 'Asia/Dubai' ] },
//   ...
// }
```

### `getAllTimezones(options?)`

Returns an object with every timezone, keyed by name. Pass `{ deprecated: true }` to include deprecated timezones.

```javascript
ct.getAllTimezones();
// {
//   'Africa/Abidjan': { name: 'Africa/Abidjan', countries: [ 'CI', 'BF', 'GH', ... ], utcOffset: 0, ... },
//   'Africa/Algiers': { name: 'Africa/Algiers', countries: [ 'DZ' ], utcOffset: 60, ... },
//   ...
// }
```

### `getTimezonesForCountry(id, options?)`

Returns the timezones used in a country, or `null` if the country doesn't exist.

```javascript
ct.getTimezonesForCountry("CL");
// [
//   { name: 'America/Coyhaique', countries: [ 'CL' ], utcOffset: -180, ... },
//   { name: 'America/Punta_Arenas', countries: [ 'CL' ], utcOffset: -180, ... },
//   { name: 'America/Santiago', countries: [ 'CL' ], utcOffset: -240, ... },
//   { name: 'Pacific/Easter', countries: [ 'CL' ], utcOffset: -360, ... }
// ]
```

### `getCountriesForTimezone(name, options?)`

Returns the countries that use a timezone, or an empty array if the timezone doesn't exist. When several countries share a timezone, **the first one is the most relevant**: usually the country the timezone is named after or located in.

```javascript
ct.getCountriesForTimezone("Europe/Zurich");
// [
//   { id: 'CH', name: 'Switzerland', timezones: [ 'Europe/Zurich' ] },
//   { id: 'DE', name: 'Germany', timezones: [ 'Europe/Berlin', 'Europe/Zurich' ] },
//   { id: 'LI', name: 'Liechtenstein', timezones: [ 'Europe/Zurich' ] }
// ]
```

### `getCountryForTimezone(name, options?)`

Returns only the most relevant country of a timezone (the first one from `getCountriesForTimezone`), or `null` if there is none.

```javascript
ct.getCountryForTimezone("Europe/Zurich");
// { id: 'CH', name: 'Switzerland', timezones: [ 'Europe/Zurich' ] }
```

## Data models

### Country

| Property    | Type     | Description                                                                                                  |
| ----------- | -------- | ------------------------------------------------------------------------------------------------------------ |
| `id`        | string   | The [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code, such as `MX`.       |
| `name`      | string   | The country's name in English.                                                                               |
| `timezones` | string[] | The names of the timezones used in the country. Deprecated ones are only listed with `{ deprecated: true }`. |

### Timezone

| Property       | Type           | Description                                                                                                                                                           |
| -------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`         | string         | The [tz database name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones), such as `America/New_York`.                                                     |
| `countries`    | string[]       | Codes of the countries that use it, most relevant first. Empty for `Etc/*`, `GMT` and `UTC`.                                                                          |
| `utcOffset`    | number         | Standard offset from UTC, in **minutes**. For example, `-300` for UTC-05:00.                                                                                          |
| `utcOffsetStr` | string         | The same offset as text, formatted `±hh:mm`.                                                                                                                          |
| `dstOffset`    | number         | Offset from UTC during [daylight saving time](https://en.wikipedia.org/wiki/Daylight_saving_time), in **minutes**. Equal to `utcOffset` when the timezone has no DST. |
| `dstOffsetStr` | string         | The same DST offset as text, formatted `±hh:mm`.                                                                                                                      |
| `aliasOf`      | string \| null | If this name is an alias, the name of the timezone it points to. `null` for primary timezones.                                                                        |
| `deprecated`   | `true`         | Present only on [deprecated timezones](#deprecated-timezones).                                                                                                        |

## Deprecated timezones

The IANA database keeps old timezone names working for backward compatibility, even after replacing them. For example, `Asia/Tel_Aviv` is an old name for `Asia/Jerusalem`, and `UTC` is an alias of `Etc/UTC`. This library marks those names with `deprecated: true`:

```javascript
ct.getTimezone("Asia/Tel_Aviv");
// {
//   name: 'Asia/Tel_Aviv',
//   countries: [ 'IL' ],
//   utcOffset: 120,
//   utcOffsetStr: '+02:00',
//   dstOffset: 180,
//   dstOffsetStr: '+03:00',
//   aliasOf: 'Asia/Jerusalem',
//   deprecated: true
// }
```

- `getTimezone()` always finds deprecated timezones, so stored names keep working.
- Lists (`getAllTimezones()`, a country's `timezones`, and so on) leave them out unless you pass `{ deprecated: true }`.
- For new data, prefer the timezone in `aliasOf`.

## TypeScript

Types are included; there is nothing extra to install.

```typescript
import {
  getCountry,
  getTimezone,
  type Country,
  type CountryCode,
  type Timezone,
  type TimezoneName,
} from "countries-and-timezones";

const germany = getCountry("DE"); // Country: a known code is never null
const fromUser = getCountry(input); // Country | null: any other string may not exist

const code: CountryCode = "MX"; // ✓
const zone: TimezoneName = "Europe/Paris"; // ✓
const typo: TimezoneName = "Europe/Pariss"; // ✗ compile-time error
```

`getAllTimezones()` is typed precisely too: deprecated names are optional keys in the result, unless you pass `{ deprecated: true }`.

## Limitations

- **Offsets are fixed summaries.** `utcOffset` and `dstOffset` describe a timezone's current rules. They don't tell you whether DST is in effect on a given date, and there is no history of past changes. To get the offset at a specific moment, use [`Intl.DateTimeFormat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat) or a date library.
- **Names are in English only.** For translated country names, see [`Intl.DisplayNames`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames).
- **Data follows releases.** Timezone rules change a few times a year. Update the package to get the latest IANA data; the [changelog](CHANGELOG.md) lists what changed in each version.

## Related projects

- [countries-db](https://www.npmjs.com/package/countries-db): minimal library with country data.
- [location-by-ip](https://www.npmjs.com/package/location-by-ip): get the location of any IP address.

## Working on something more complex?

Meet [Spott](https://spott.dev):

- **Search any city, country or administrative division** in the world, by full name or with autocomplete.
- Find a place from an IP address.
- Access more than 240,000 places, in more than 20 languages.

[![Spott API for cities, countries and administrative divisions](https://spott-assets.s3.amazonaws.com/marketing/banner-720px.png)](https://spott.dev)

## Support

If this library saves you time, consider [sponsoring the project](https://github.com/sponsors/manuelmhtr).

## License

[MIT](LICENSE)
