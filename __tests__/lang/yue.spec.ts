import { format } from '../../src/full';

describe('yue', () => {
  const relativeDate = new Date(0);
  const cases: [number, string, string][] = [
    [9, '啱啱', '幾秒後'],
    [10, '10 秒前', '10 秒後'],
    [60, '1 分鐘前', '1 分鐘後'],
    [120, '2 分鐘前', '2 分鐘後'],
    [3600, '1 小時前', '1 小時後'],
    [7200, '2 小時前', '2 小時後'],
    [86400, '1 日前', '1 日後'],
    [172800, '2 日前', '2 日後'],
    [604800, '1 個星期前', '1 個星期後'],
    [1209600, '2 個星期前', '2 個星期後'],
    [2628000, '1 個月前', '1 個月後'],
    [5256000, '2 個月前', '2 個月後'],
    [31536000, '1 年前', '1 年後'],
    [63072000, '2 年前', '2 年後'],
  ];

  test.each(cases)('formats %i seconds in both directions', (seconds, past, future) => {
    expect(format(-seconds * 1000, 'yue', { relativeDate })).toBe(past);
    expect(format(seconds * 1000, 'yue', { relativeDate })).toBe(future);
  });
});
