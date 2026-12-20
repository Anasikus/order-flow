import type { Item } from '../types/order';
import { isMatchedItem } from '../types/matchedItem';
import { ItemCard } from './ItemCard';
import { PendingItem } from './PendingItem';
import { formatMoney } from '../utils/formatMoney';

interface ItemsCardsProps {
  items: Item[];
  revealedIds?: number[];
  onPendingClick?: () => void;
  pendingActionable?: boolean;
  raw?: boolean;
}

export function ItemsCards({ items, revealedIds, onPendingClick, pendingActionable = true, raw = false }: ItemsCardsProps) {
  if (raw) {
    return (
      <div className="grid gap-3 lg:hidden">
        {items.map((item) => (
          <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="text-base font-medium leading-6 text-slate-900 [overflow-wrap:anywhere]">{item.clientName}</h3>
            <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-200 pt-3 text-sm">
              <div><dt className="text-slate-500">Кол-во</dt><dd className="mt-1">{item.quantity} {item.unit}</dd></div>
              <div><dt className="text-slate-500">Цена, ₽</dt><dd className="mt-1 tabular-nums">{item.unitPriceKopecks === null ? 'Уточняется' : formatMoney(item.unitPriceKopecks)}</dd></div>
              <div><dt className="text-slate-500">Сумма, ₽</dt><dd className="mt-1 font-semibold tabular-nums">{item.lineTotalKopecks === null ? 'Уточняется' : formatMoney(item.lineTotalKopecks)}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    );
  }

  const matchedItems = items.filter(isMatchedItem);
  const pendingItems = items.filter((item) => item.status === 'pending');

  return (
    <div className="grid gap-3 lg:hidden">
      {matchedItems.map((item) => <ItemCard key={item.id} item={item} revealed={revealedIds ? revealedIds.includes(item.id) : true} raw={raw} />)}
      {pendingItems.map((item) => <PendingItem key={item.id} item={item} variant="card" onClick={onPendingClick} actionable={pendingActionable} />)}
    </div>
  );
}
