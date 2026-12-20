import type { Item } from './order';

export type MatchedItem = Item & {
  status: 'matched';
  supplierName: string;
  supplierSku: string;
  unitPriceKopecks: number;
  lineTotalKopecks: number;
};

export function isMatchedItem(item: Item): item is MatchedItem {
  return item.status === 'matched'
    && item.supplierName !== null
    && item.supplierSku !== null
    && item.unitPriceKopecks !== null
    && item.lineTotalKopecks !== null;
}
