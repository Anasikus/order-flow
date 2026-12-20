import type { Item } from '../types/order';
import { isMatchedItem } from '../types/matchedItem';

export function getMatchedTotalKopecks(items: Item[]): number {
  return items.filter(isMatchedItem).reduce((total, item) => total + item.lineTotalKopecks, 0);
}
