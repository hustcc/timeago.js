import { setTimerId, getDateAttribute } from './utils/dom';
import { formatDiff, diffSec, nextInterval } from './utils/date';
import { getLocale } from './register';
import { LocaleFunc, Opts } from './interface';

// Cloning a node copies its timeago-id attribute, but not its timer.
let nodeTimers = new WeakMap<HTMLElement, number>();
const timers = new Set<number>();

// run with timer(setTimeout)
function run(node: HTMLElement, date: string, localeFunc: LocaleFunc, opts: Opts): void {
  cancel(node);

  const { relativeDate, minInterval } = opts;

  // get diff seconds
  const diff = diffSec(date, relativeDate);
  // render
  node.innerText = formatDiff(diff, localeFunc);

  const tid = (setTimeout(() => {
    run(node, date, localeFunc, opts);
  }, Math.min(Math.max(nextInterval(diff), minInterval || 1) * 1000, 0x7fffffff)) as unknown) as number;

  nodeTimers.set(node, tid);
  timers.add(tid);
  setTimerId(node, tid);
}

/**
 * cancel a timer or all timers
 * @param node - node hosting the time string
 */
export function cancel(node?: HTMLElement): void {
  if (node) {
    const tid = nodeTimers.get(node);
    if (tid === undefined) return;
    clearTimeout(tid);
    timers.delete(tid);
    nodeTimers.delete(node);
  } else {
    timers.forEach((tid) => clearTimeout(tid));
    timers.clear();
    nodeTimers = new WeakMap();
  }
}

/**
 * render a dom realtime
 * @param nodes
 * @param locale
 * @param opts
 */
export function render(nodes: HTMLElement | HTMLElement[] | NodeList, locale?: string, opts?: Opts) {
  const nodeList: HTMLElement[] = nodes instanceof NodeList
    ? Array.from(nodes as NodeListOf<HTMLElement>)
    : Array.isArray(nodes) ? nodes : [nodes as HTMLElement];

  nodeList.forEach((node: HTMLElement) => {
    run(node, getDateAttribute(node), getLocale(locale), opts || {});
  });

  return nodeList;
}
