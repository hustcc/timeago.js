import { format, register } from '../../src';
import ur from '../../src/lang/ur';

register('ur', ur);

let date = new Date();

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(0);
  date = new Date();
});
afterEach(() => {
  vi.useRealTimers();
});
describe('ur', () => {
  test('time ago', () => {
    vi.setSystemTime(9 * 1000);
    expect(format(date, 'ur')).toEqual('ابھی');

    vi.setSystemTime(30 * 1000);
    expect(format(date, 'ur')).toEqual('30 سیکنڈ پہلے');

    vi.setSystemTime(1000 * 60);
    expect(format(date, 'ur')).toEqual('1 منٹ پہلے');

    vi.setSystemTime(1000 * 60 * 30);
    expect(format(date, 'ur')).toEqual('30 منٹ پہلے');

    vi.setSystemTime(1000 * 60 * 60);
    expect(format(date, 'ur')).toEqual('1 گھنٹہ پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 8);
    expect(format(date, 'ur')).toEqual('8 گھنٹے پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 24);
    expect(format(date, 'ur')).toEqual('1 دن پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 24 * 3);
    expect(format(date, 'ur')).toEqual('3 دن پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 24 * 7);
    expect(format(date, 'ur')).toEqual('1 ہفتہ پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 24 * 7 * 3);
    expect(format(date, 'ur')).toEqual('3 ہفتے پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 24 * 31);
    expect(format(date, 'ur')).toEqual('1 مہینہ پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 24 * 31 * 4);
    expect(format(date, 'ur')).toEqual('4 مہینے پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 24 * 366);
    expect(format(date, 'ur')).toEqual('1 سال پہلے');

    vi.setSystemTime(1000 * 60 * 60 * 24 * 366 * 10);
    expect(format(date, 'ur')).toEqual('10 سال پہلے');
  });
  test('time in', () => {
    vi.setSystemTime(-9 * 1000);
    expect(format(date, 'ur')).toEqual('تھوڑی دیر میں');

    vi.setSystemTime(-30 * 1000);
    expect(format(date, 'ur')).toEqual('30 سیکنڈ بعد');

    vi.setSystemTime(-1000 * 60);
    expect(format(date, 'ur')).toEqual('1 منٹ بعد');

    vi.setSystemTime(-1000 * 60 * 30);
    expect(format(date, 'ur')).toEqual('30 منٹ بعد');

    vi.setSystemTime(-1000 * 60 * 60);
    expect(format(date, 'ur')).toEqual('1 گھنٹے بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 8);
    expect(format(date, 'ur')).toEqual('8 گھنٹے بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 24);
    expect(format(date, 'ur')).toEqual('1 دن بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 24 * 3);
    expect(format(date, 'ur')).toEqual('3 دن بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 24 * 7);
    expect(format(date, 'ur')).toEqual('1 ہفتے بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 24 * 7 * 3);
    expect(format(date, 'ur')).toEqual('3 ہفتے بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 24 * 31);
    expect(format(date, 'ur')).toEqual('1 مہینے بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 24 * 31 * 4);
    expect(format(date, 'ur')).toEqual('4 مہینے بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 24 * 366);
    expect(format(date, 'ur')).toEqual('1 سال بعد');

    vi.setSystemTime(-1000 * 60 * 60 * 24 * 366 * 10);
    expect(format(date, 'ur')).toEqual('10 سال بعد');
  });
});
