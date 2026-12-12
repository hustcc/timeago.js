export default function(number: number, index: number): [string, string] {
  const langTable = [
    ['chiar acum', 'chiar acum'],
    ['acum %s secunde', 'peste %s secunde'],
    ['acum un minut', 'peste un minut'],
    ['acum %s minute', 'peste %s minute'],
    ['acum o oră', 'peste o oră'],
    ['acum %s ore', 'peste %s ore'],
    ['acum o zi', 'peste o zi'],
    ['acum %s zile', 'peste %s zile'],
    ['acum o săptămână', 'peste o săptămână'],
    ['acum %s săptămâni', 'peste %s săptămâni'],
    ['acum o lună', 'peste o lună'],
    ['acum %s luni', 'peste %s luni'],
    ['acum un an', 'peste un an'],
    ['acum %s ani', 'peste %s ani'],
  ];

  const lastTwoDigits = number % 100;
  if (number < 20 || (lastTwoDigits > 0 && lastTwoDigits < 20)) {
    return langTable[index] as [string, string];
  }

  // A `de` preposition must be added between the number and the noun
  // unless its last two digits are 01 to 19.
  return [langTable[index][0].replace('%s', '%s de'), langTable[index][1].replace('%s', '%s de')];
}
