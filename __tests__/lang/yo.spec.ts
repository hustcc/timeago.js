import { format, register } from '../../src';
import { yo } from '../../src/lang';

register('yo', yo);

const relativeDate = new Date('2025-01-01T00:00:00Z');
const cases: [number, string, string][] = [
  [9, 'ní báyìí', 'nísinsìyí'],
  [10, 'ìṣẹ́jú àáyá 10 sẹ́yìn', 'ó ku ìṣẹ́jú àáyá 10'],
  [60, 'ìṣẹ́jú 1 sẹ́yìn', 'ó ku ìṣẹ́jú 1'],
  [300, 'ìṣẹ́jú 5 sẹ́yìn', 'ó ku ìṣẹ́jú 5'],
  [3600, 'wákàtí 1 sẹ́yìn', 'ó ku wákàtí 1'],
  [7200, 'wákàtí 2 sẹ́yìn', 'ó ku wákàtí 2'],
  [86400, 'ọjọ́ 1 sẹ́yìn', 'ó ku ọjọ́ 1'],
  [172800, 'ọjọ́ 2 sẹ́yìn', 'ó ku ọjọ́ 2'],
  [604800, 'ọ̀sẹ̀ 1 sẹ́yìn', 'ó ku ọ̀sẹ̀ 1'],
  [3 * 604800, 'ọ̀sẹ̀ 3 sẹ́yìn', 'ó ku ọ̀sẹ̀ 3'],
  [31 * 86400, 'oṣù 1 sẹ́yìn', 'ó ku oṣù 1'],
  [124 * 86400, 'oṣù 4 sẹ́yìn', 'ó ku oṣù 4'],
  [366 * 86400, 'ọdún 1 sẹ́yìn', 'ó ku ọdún 1'],
  [3660 * 86400, 'ọdún 10 sẹ́yìn', 'ó ku ọdún 10'],
];

test('formats the present in Yoruba', () => {
  expect(format(relativeDate, 'yo', { relativeDate })).toBe('ní báyìí');
});

test.each(cases)('formats a difference of %i seconds in Yoruba', (seconds, past, future) => {
  expect(format(relativeDate.getTime() - seconds * 1000, 'yo', { relativeDate })).toBe(past);
  expect(format(relativeDate.getTime() + seconds * 1000, 'yo', { relativeDate })).toBe(future);
});
