import type { Item } from '../types/order';
import { isMatchedItem } from '../types/matchedItem';
import { ItemRow } from './ItemRow';
import { PendingItem } from './PendingItem';

interface ItemsTableProps {
  items: Item[];
  revealedIds?: number[];
  onPendingClick?: () => void;
  pendingActionable?: boolean;
  raw?: boolean;
}

export function ItemsTable({ items, revealedIds, onPendingClick, pendingActionable = true, raw = false }: ItemsTableProps) {
  const matchedItems = items.filter(isMatchedItem);
  const pendingItems = items.filter((item) => item.status === 'pending');

  return (
    <div className="hidden overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm lg:block">
      <table className="w-full table-fixed border-collapse text-left">
        <colgroup>
          <col className="w-[21%]" />
          <col className="w-[23%]" />
          <col className="w-[9%]" />
          <col className="w-[13%]" />
          <col className="w-[14%]" />
          <col className="w-[20%]" />
        </colgroup>
        <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            <th scope="col" className="px-4 py-3">Вы запросили</th>
            <th scope="col" className="px-4 py-3">Мы подобрали</th>
            <th scope="col" className="px-4 py-3">Кол-во</th>
            <th scope="col" className="px-4 py-3 text-right">Цена</th>
            <th scope="col" className="px-4 py-3 text-right">Сумма</th>
            <th scope="col" className="px-4 py-3">Срок отгрузки</th>
          </tr>
        </thead>
        <tbody>
          {matchedItems.map((item) => <ItemRow key={item.id} item={item} revealed={revealedIds ? revealedIds.includes(item.id) : true} raw={raw} />)}
          {pendingItems.map((item) => <PendingItem key={item.id} item={item} variant="row" onClick={onPendingClick} actionable={pendingActionable} />)}
        </tbody>
      </table>
    </div>
  );
}
