// Runs against the published type declarations (esm/types.d.ts), not ../src,
// so a build that drops the getAllTimezones narrowing fails here.
// Run with `npm run test:types:built`, which builds first.
import {expectType, expectAssignable, expectNotAssignable} from 'tsd';
import {
  type Timezone,
  type TimezoneName,
  getAllTimezones,
  getTimezone,
} from '../esm/types';

expectType<Record<TimezoneName, Timezone>>(getAllTimezones({deprecated: true}));
expectAssignable<Record<'Africa/Accra', Timezone>>(
  getAllTimezones({deprecated: true}),
);
expectAssignable<Record<'Europe/Berlin', Timezone>>(getAllTimezones());
expectNotAssignable<Record<TimezoneName, Timezone>>(getAllTimezones());
expectNotAssignable<Record<'Africa/Accra', Timezone>>(getAllTimezones());
expectType<TimezoneName | null>(getTimezone('UTC').aliasOf);
