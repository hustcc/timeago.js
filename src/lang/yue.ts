const units = ['秒', '分鐘', '小時', '日', '個星期', '個月', '年'];

export default function(diff: number, idx: number): [string, string] {
  if (idx === 0) return ['啱啱', '幾秒後'];
  const unit = units[Math.floor(idx / 2)];
  return [`${diff} ${unit}前`, `${diff} ${unit}後`];
}
