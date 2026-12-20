import type { Item } from '../types/order';

interface PendingItemProps {
  item: Item;
  variant: 'row' | 'card';
  onClick?: () => void;
  actionable?: boolean;
}

const pendingNote = 'Товар временно отсутствует. Эта позиция не включена в текущий итог.';

export function PendingItem({ item, variant, onClick, actionable = true }: PendingItemProps) {
  if (variant === 'row') {
    return (
      <tr className={`border-t align-top text-sm text-slate-700 transition-all duration-500 ${actionable ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-white'}`}>
        <td className="px-4 py-5 font-medium leading-6 text-slate-900 break-words">{item.clientName}<span className="mt-1 block text-xs font-normal text-slate-500">{item.quantity} {item.unit}</span></td>
        <td className="px-4 py-5" colSpan={5}>
          {actionable && <><button type="button" onClick={onClick} className="rounded-md border border-amber-300 bg-white px-3 py-2 text-left text-xs font-semibold text-amber-900 hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-blue-800">Ожидает решения · Подробнее</button><p className="mt-2 leading-6 text-slate-600">{item.quantity} {item.unit}. {pendingNote}</p></>}
        </td>
      </tr>
    );
  }

  return (
    <article className={`min-w-0 rounded-lg border p-4 shadow-sm transition-all duration-500 ${actionable ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-white'}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Вы запросили</p>
      <h3 className="mt-1 text-base font-medium leading-6 text-slate-900 [overflow-wrap:anywhere]">{item.clientName}, {item.quantity} {item.unit}</h3>
      {actionable && <div className="mt-3 border-l-2 border-slate-300 pl-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Мы подобрали</p>
        <button type="button" onClick={onClick} className="mt-2 rounded-md border border-amber-300 bg-white px-3 py-2 text-left text-xs font-semibold text-amber-900 hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-blue-800">Ожидает решения · Подробнее</button>
      </div>}
      {actionable && <p className="mt-3 border-t border-slate-200 pt-3 text-sm leading-6 text-slate-600">{pendingNote}</p>}
    </article>
  );
}
