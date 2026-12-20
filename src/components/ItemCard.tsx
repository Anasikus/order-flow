import type { MatchedItem } from '../types/matchedItem';
import { formatMoney } from '../utils/formatMoney';

interface ItemCardProps {
  item: MatchedItem;
  revealed?: boolean;
  raw?: boolean;
}

export function ItemCard({ item, revealed = true, raw = false }: ItemCardProps) {
  return (
    <article className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Вы запросили</p>
      <h3 className="mt-1 text-base font-medium leading-6 text-slate-900 [overflow-wrap:anywhere]">{item.clientName}</h3>
      {!raw && <div className={`my-3 border-l-2 border-slate-300 pl-3 transition-all duration-500 ease-in-out ${revealed ? 'animate-reveal' : ''}`}>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Мы подобрали</p>
        {revealed ? <><span className="mt-1 inline-block text-xs font-semibold text-emerald-700">✓ Мы подобрали</span><p className="mt-1 text-base font-medium leading-6 text-slate-900 [overflow-wrap:anywhere]">{item.supplierName}</p><p className="mt-1 text-xs text-slate-500">Артикул {item.supplierSku}</p></> : <p className="mt-1 text-sm text-slate-500">Подбираем товар…</p>}
      </div>}
      <dl className={`grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-200 pt-3 text-sm ${raw ? 'mt-3' : ''}`}>
        <div>
          <dt className="text-xs text-slate-500">Количество</dt>
          <dd className="mt-1 text-slate-800">{item.quantity} {item.unit}</dd>
        </div>
        {!raw && <div>
          <dt className="text-xs text-slate-500">Цена за единицу</dt>
          <dd className="mt-1 tabular-nums text-slate-800">{revealed ? formatMoney(item.unitPriceKopecks) : '—'}</dd>
        </div>}
        {!raw && <div>
          <dt className="text-xs text-slate-500">Сумма</dt>
          <dd className="mt-1 font-semibold tabular-nums text-slate-900">{revealed ? formatMoney(item.lineTotalKopecks) : '—'}</dd>
        </div>}
        {!raw && <div>
          <dt className="text-xs text-slate-500">Срок отгрузки</dt>
          <dd className="mt-1 break-words leading-5 text-slate-800">{revealed ? item.shippingEta ?? 'Уточняется' : 'Уточняется'}</dd>
        </div>}
      </dl>
    </article>
  );
}
