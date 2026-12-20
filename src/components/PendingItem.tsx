import type { Item } from '../types/order';

interface PendingItemProps {
  item: Item;
  variant: 'row' | 'card';
  onClick?: () => void;
  actionable?: boolean;
}

const pendingNote = 'Требуется ваше решение. Позиция не включена в текущий итог.';

export function PendingItem({ item, variant, onClick, actionable = true }: PendingItemProps) {
  if (variant === 'row') {
    return (
      <tr className={`border-t align-top text-sm text-slate-700 transition-all duration-500 ${actionable ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-white'}`}>
        <td className="px-4 py-5 font-medium leading-6 text-slate-900 break-words">{item.clientName}</td>
        <td className="px-4 py-5">{actionable && <><button type="button" onClick={onClick} className="animate-reveal rounded-md border border-amber-300 bg-white px-3 py-2 text-left text-xs font-semibold text-amber-900 hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-blue-800">Ожидает решения · Подробнее</button><p className="mt-2 leading-6 text-slate-600">{pendingNote}</p></>}</td>
        <td className="whitespace-nowrap px-4 py-5">{item.quantity} {item.unit}</td>
        <td className="px-4 py-5 text-right text-slate-500">Уточняется</td>
        <td className="px-4 py-5 text-right text-slate-500">Уточняется</td>
        <td className="px-4 py-5" />
      </tr>
    );
  }

  return (
    <article className={`min-w-0 rounded-lg border p-4 shadow-sm transition-all duration-500 ${actionable ? 'border-amber-200 bg-amber-50' : 'border-slate-200 bg-white'}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Вы запросили</p>
      <h3 className="mt-1 text-base font-medium leading-6 text-slate-900 [overflow-wrap:anywhere]">{item.clientName}</h3>
      <p className="mt-2 text-sm text-slate-600">Кол-во: {item.quantity} {item.unit}</p>
      {actionable && <div className="mt-3 border-l-2 border-slate-300 pl-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Мы подобрали</p>
        <button type="button" onClick={onClick} className="animate-reveal mt-2 rounded-md border border-amber-300 bg-white px-3 py-2 text-left text-xs font-semibold text-amber-900 hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-blue-800">Ожидает решения · Подробнее</button>
      </div>}
      {actionable && <p className="mt-3 border-t border-slate-200 pt-3 text-sm leading-6 text-slate-600">{pendingNote}</p>}
    </article>
  );
}
