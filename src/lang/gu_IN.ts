const units = ['સેકંડ', 'મિનિટ', 'કલાક', 'દિવસ', 'અઠવાડિયા', 'મહિના', 'વર્ષ'];

export default function gu_IN(diff: number, index: number): [string, string] {
  if (index === 0) return ['હમણાં જ', 'થોડી જ વારમાં'];
  const unit = units[Math.floor(index / 2)];
  return [`${diff} ${unit} પહેલાં`, `${diff} ${unit}માં`];
}
