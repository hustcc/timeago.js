import { format, register } from '../../src';
import { gu_IN } from '../../src/lang';

register('gu_IN', gu_IN);

describe('gu_IN', () => {
  const relativeDate = new Date('2026-05-01T00:00:00Z');
  const day = 86400;

  test.each([
    [9, 'હમણાં જ', 'થોડી જ વારમાં'],
    [10, '10 સેકંડ પહેલાં', '10 સેકંડમાં'],
    [60, '1 મિનિટ પહેલાં', '1 મિનિટમાં'],
    [7200, '2 કલાક પહેલાં', '2 કલાકમાં'],
    [day, '1 દિવસ પહેલાં', '1 દિવસમાં'],
    [7 * day, '1 અઠવાડિયા પહેલાં', '1 અઠવાડિયામાં'],
    [62 * day, '2 મહિના પહેલાં', '2 મહિનામાં'],
    [365 * day, '1 વર્ષ પહેલાં', '1 વર્ષમાં'],
  ])('formats a difference of %i seconds', (seconds, past, future) => {
    const offset = seconds * 1000;
    expect(format(relativeDate.getTime() - offset, 'gu_IN', { relativeDate })).toBe(past);
    expect(format(relativeDate.getTime() + offset, 'gu_IN', { relativeDate })).toBe(future);
  });
});
