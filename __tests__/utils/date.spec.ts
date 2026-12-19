import { toDate, formatDiff, diffSec, nextInterval } from '../../src/utils/date';
import { register, getLocale } from '../../src/register';
import en_US from '../../src/lang/en_US';
import zh_CN from '../../src/lang/zh_CN';

register('en_US', en_US);
register('zh_CN', zh_CN);

describe('date', () => {
  test('toDate', () => {
    expect(toDate('1992-08-01')).toBeInstanceOf(Date);
    expect(toDate(712627200000)).toBeInstanceOf(Date);

    expect(toDate('2017-2-5 3:57:52UTC')).toBeInstanceOf(Date);
    expect(toDate('2017-2-5T3:57:52Z')).toBeInstanceOf(Date);

    expect(toDate()).toBeInstanceOf(Date);
  });

  test('toDate timezone offset', () => {
    // positive offsets already worked
    expect(toDate('2021-01-19T14:23:07+04:00').toISOString()).toEqual(
      '2021-01-19T10:23:07.000Z',
    );
    // negative offsets used to produce an Invalid Date because the global
    // `-` -> `/` replacement ate the offset's minus sign.
    expect(toDate('2021-01-19T14:23:07-04:00').toISOString()).toEqual(
      '2021-01-19T18:23:07.000Z',
    );
    expect(toDate('2021-01-19T14:23:07.418-04:00').toISOString()).toEqual(
      '2021-01-19T18:23:07.000Z',
    );
    expect(toDate('2021-01-19T14:23:07-0530').toISOString()).toEqual(
      '2021-01-19T19:53:07.000Z',
    );
  });

  test('toDate date-only string ending in a dash and digits', () => {
    // the trailing `-2020` is the year, not a timezone offset
    const d = toDate('12-31-2020');
    expect([d.getFullYear(), d.getMonth(), d.getDate()]).toEqual([2020, 11, 31]);
    const d2 = toDate('01-02-2020');
    expect([d2.getFullYear(), d2.getMonth(), d2.getDate()]).toEqual([2020, 0, 2]);
  });

  test('toDate keeps the offset after a space, AM/PM or GMT', () => {
    const iso = '2021-01-19T18:23:07.000Z';
    expect(toDate('2021-01-19 14:23:07 -04:00').toISOString()).toEqual(iso);
    expect(toDate('2021-01-19 14:23:07 -0400').toISOString()).toEqual(iso);
    expect(toDate('Tue Jan 19 2021 14:23:07 GMT-0400').toISOString()).toEqual(iso);
    expect(toDate('2021-01-19 2:23:07 PM -04:00').toISOString()).toEqual(iso);
  });

  test('formatDiff', () => {
    expect(formatDiff(100, getLocale('en_US'))).toEqual('1 minute ago');
    expect(formatDiff(-1000, getLocale('en_US'))).toEqual('in 16 minutes');

    expect(formatDiff(-1000, getLocale('not-exist-locale'))).toEqual('in 16 minutes');

    // Big number test
    expect(formatDiff(-9999999999999999999999, getLocale('en_US'))).toEqual('in 317097919837645 years');
  });

  test('diffSec', () => {
    const now = new Date();
    expect(diffSec(now, now)).toBeCloseTo(0, 0);
    expect(diffSec(new Date(+now - 10000), now)).toBeCloseTo(10, 0);
  });

  test('nextInterval', () => {
    expect(nextInterval(1)).toEqual(1);
    expect(nextInterval(30)).toEqual(1);
    expect(nextInterval(110)).toEqual(10);
    expect(nextInterval(2 * 3600 + 100)).toEqual(3500);
    expect(nextInterval(3600 * 24 + 3600)).toEqual(23 * 3600);
    // future times (negative diff) must use the same interval as past times
    expect(nextInterval(-110)).toEqual(10);
    expect(nextInterval(-(2 * 3600 + 100))).toEqual(3500);
    expect(nextInterval(-(3600 * 24 + 3600))).toEqual(23 * 3600);
  });
});

