import type { Item } from '../types/order';

interface PendingItemProps {
  item: Item;
  variant: 'row' | 'card';
}

const pendingNote = 'Эта позиция ещё оценивается, в текущий итог не включена';

export function PendingItem({ item, variant }: PendingItemProps) {
  if (variant === 'row') {
    return (
      <tr className="border-t border-slate-200 bg-slate-100 align-top text-sm text-slate-700">
        <td className="px-4 py-5 font-medium leading-6 text-slate-900 break-words">{item.clientName}</td>
        <td className="px-4 py-5" colSpan={5}>
          <span className="inline-flex rounded-md border border-slate-300 bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">Ожидает подбора</span>
          <p className="mt-2 leading-6 text-slate-600">{item.quantity} {item.unit}. {pendingNote}</p>
        </td>
      </tr>
    );
  }

  return (
    <article className="min-w-0 rounded-lg border border-slate-300 bg-slate-100 p-4 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Вы запросили</p>
      <h3 className="mt-1 text-base font-medium leading-6 text-slate-900 [overflow-wrap:anywhere]">{item.clientName}, {item.quantity} {item.unit}</h3>
      <div className="mt-3 border-l-2 border-slate-300 pl-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Мы подобрали</p>
        <span className="mt-2 inline-flex rounded-md border border-slate-300 bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">Ожидает подбора</span>
      </div>
      <p className="mt-3 border-t border-slate-200 pt-3 text-sm leading-6 text-slate-600">{pendingNote}</p>
    </article>
  );
}
