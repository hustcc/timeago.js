const YO = ['ìṣẹ́jú àáyá', 'ìṣẹ́jú', 'wákàtí', 'ọjọ́', 'ọ̀sẹ̀', 'oṣù', 'ọdún'];

export default function(diff: number, idx: number): [string, string] {
  if (idx === 0) return ['ní báyìí', 'nísinsìyí'];
  const duration = `${YO[Math.floor(idx / 2)]} ${diff}`;
  return [`${duration} sẹ́yìn`, `ó ku ${duration}`];
}
