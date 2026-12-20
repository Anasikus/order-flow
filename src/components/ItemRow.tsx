import type { MatchedItem } from '../types/matchedItem';
import { formatMoney } from '../utils/formatMoney';

interface ItemRowProps {
  item: MatchedItem;
  revealed?: boolean;
  raw?: boolean;
}

export function ItemRow({ item, revealed = true, raw = false }: ItemRowProps) {
  return (
    <tr className="border-t border-slate-200 align-top text-sm text-slate-700">
      <td className="min-w-0 px-4 py-4 font-medium leading-6 text-slate-900 [overflow-wrap:anywhere]">{item.clientName}</td>
      <td className="min-w-0 px-4 py-4 leading-6 [overflow-wrap:anywhere]">
        {raw ? null : revealed ? <div className="animate-reveal transition-all duration-500 ease-in-out"><span className="mb-1 inline-block text-xs font-semibold text-emerald-700">✓ Мы подобрали</span><span className="block font-medium text-slate-900">{item.supplierName}</span><span className="mt-1 block text-xs text-slate-500">Артикул {item.supplierSku}</span></div> : <span className="text-slate-500">Подбираем товар…</span>}
      </td>
      <td className="whitespace-nowrap px-4 py-4">{item.quantity} {item.unit}</td>
      <td className="whitespace-nowrap px-4 py-4 text-right tabular-nums">{raw ? null : revealed ? formatMoney(item.unitPriceKopecks) : '—'}</td>
      <td className="whitespace-nowrap px-4 py-4 text-right font-semibold tabular-nums text-slate-900">{raw ? null : revealed ? formatMoney(item.lineTotalKopecks) : '—'}</td>
      <td className="min-w-0 px-4 py-4 leading-6 [overflow-wrap:anywhere]">{raw ? null : revealed ? item.shippingEta ?? 'Уточняется' : 'Уточняется'}</td>
    </tr>
  );
}
