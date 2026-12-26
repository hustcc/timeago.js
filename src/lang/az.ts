export default function(number: number, index: number): [string, string] {
  return [
    ['indicə', 'indi'],
    ['%s saniyə əvvəl', '%s saniyə sonra'],
    ['1 dəqiqə əvvəl', '1 dəqiqə sonra'],
    ['%s dəqiqə əvvəl', '%s dəqiqə sonra'],
    ['1 saat əvvəl', '1 saat sonra'],
    ['%s saat əvvəl', '%s saat sonra'],
    ['1 gün əvvəl', '1 gün sonra'],
    ['%s gün əvvəl', '%s gün sonra'],
    ['1 həftə əvvəl', '1 həftə sonra'],
    ['%s həftə əvvəl', '%s həftə sonra'],
    ['1 ay əvvəl', '1 ay sonra'],
    ['%s ay əvvəl', '%s ay sonra'],
    ['1 il əvvəl', '1 il sonra'],
    ['%s il əvvəl', '%s il sonra'],
  ][index] as [string, string];
}
