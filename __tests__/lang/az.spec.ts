import { vi } from 'vitest';
import { register, format } from '../../src';
import az from '../../src/lang/az';

register('az', az);

let date = new Date();

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(0);
  date = new Date();
});
afterEach(() => {
  vi.useRealTimers();
});
describe('az', () => {
  test('time ago', () => {
    vi.setSystemTime(9000);
    expect(format(date, 'az')).toEqual('indicə');

    vi.setSystemTime(30000);
    expect(format(date, 'az')).toEqual('30 saniyə əvvəl');

    vi.setSystemTime(60000);
    expect(format(date, 'az')).toEqual('1 dəqiqə əvvəl');

    vi.setSystemTime(1800000);
    expect(format(date, 'az')).toEqual('30 dəqiqə əvvəl');

    vi.setSystemTime(3600000);
    expect(format(date, 'az')).toEqual('1 saat əvvəl');

    vi.setSystemTime(28800000);
    expect(format(date, 'az')).toEqual('8 saat əvvəl');

    vi.setSystemTime(86400000);
    expect(format(date, 'az')).toEqual('1 gün əvvəl');

    vi.setSystemTime(259200000);
    expect(format(date, 'az')).toEqual('3 gün əvvəl');

    vi.setSystemTime(604800000);
    expect(format(date, 'az')).toEqual('1 həftə əvvəl');

    vi.setSystemTime(1814400000);
    expect(format(date, 'az')).toEqual('3 həftə əvvəl');

    vi.setSystemTime(2678400000);
    expect(format(date, 'az')).toEqual('1 ay əvvəl');

    vi.setSystemTime(10713600000);
    expect(format(date, 'az')).toEqual('4 ay əvvəl');

    vi.setSystemTime(31622400000);
    expect(format(date, 'az')).toEqual('1 il əvvəl');

    vi.setSystemTime(316224000000);
    expect(format(date, 'az')).toEqual('10 il əvvəl');
  });
  test('time in', () => {
    vi.setSystemTime(-9000);
    expect(format(date, 'az')).toEqual('indi');

    vi.setSystemTime(-30000);
    expect(format(date, 'az')).toEqual('30 saniyə sonra');

    vi.setSystemTime(-60000);
    expect(format(date, 'az')).toEqual('1 dəqiqə sonra');

    vi.setSystemTime(-1800000);
    expect(format(date, 'az')).toEqual('30 dəqiqə sonra');

    vi.setSystemTime(-3600000);
    expect(format(date, 'az')).toEqual('1 saat sonra');

    vi.setSystemTime(-28800000);
    expect(format(date, 'az')).toEqual('8 saat sonra');

    vi.setSystemTime(-86400000);
    expect(format(date, 'az')).toEqual('1 gün sonra');

    vi.setSystemTime(-259200000);
    expect(format(date, 'az')).toEqual('3 gün sonra');

    vi.setSystemTime(-604800000);
    expect(format(date, 'az')).toEqual('1 həftə sonra');

    vi.setSystemTime(-1814400000);
    expect(format(date, 'az')).toEqual('3 həftə sonra');

    vi.setSystemTime(-2678400000);
    expect(format(date, 'az')).toEqual('1 ay sonra');

    vi.setSystemTime(-10713600000);
    expect(format(date, 'az')).toEqual('4 ay sonra');

    vi.setSystemTime(-31622400000);
    expect(format(date, 'az')).toEqual('1 il sonra');

    vi.setSystemTime(-316224000000);
    expect(format(date, 'az')).toEqual('10 il sonra');
  });
});
