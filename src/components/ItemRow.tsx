import type { MatchedItem } from '../types/matchedItem';
import { formatMoney } from '../utils/formatMoney';

interface ItemRowProps {
  item: MatchedItem;
}

export function ItemRow({ item }: ItemRowProps) {
  return (
    <tr className="border-t border-slate-200 align-top text-sm text-slate-700">
      <td className="min-w-0 px-4 py-4 font-medium leading-6 text-slate-900 [overflow-wrap:anywhere]">{item.clientName}</td>
      <td className="min-w-0 px-4 py-4 leading-6 [overflow-wrap:anywhere]">
        <span className="block font-medium text-slate-900">{item.supplierName}</span>
        <span className="mt-1 block text-xs text-slate-500">Артикул {item.supplierSku}</span>
      </td>
      <td className="whitespace-nowrap px-4 py-4">{item.quantity} {item.unit}</td>
      <td className="whitespace-nowrap px-4 py-4 text-right tabular-nums">{formatMoney(item.unitPriceKopecks)}</td>
      <td className="whitespace-nowrap px-4 py-4 text-right font-semibold tabular-nums text-slate-900">{formatMoney(item.lineTotalKopecks)}</td>
      <td className="min-w-0 px-4 py-4 leading-6 [overflow-wrap:anywhere]">{item.shippingEta ?? 'Уточняется'}</td>
    </tr>
  );
}
