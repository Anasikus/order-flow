import { useEffect, useRef } from 'react';
import type { Item } from '../types/order';
import { formatMoney } from '../utils/formatMoney';

interface ReceiptModalProps {
  orderNumber: string;
  items: Item[];
  totalKopecks: number;
  onClose: () => void;
}

export function ReceiptModal({ orderNumber, items, totalKopecks, onClose }: ReceiptModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 print:static print:block print:bg-white print:p-0">
      <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="receipt-title" className="receipt-print max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl bg-white p-6 shadow-2xl outline-none print:max-h-none print:overflow-visible print:rounded-none print:shadow-none">
        <div className="border-b border-dashed border-slate-400 pb-4 text-center">
          <h2 id="receipt-title" className="text-xl font-bold tracking-wide text-slate-950">Чек об оплате</h2>
          <p className="mt-1 text-sm text-slate-600">Заявка № {orderNumber}</p>
          <p className="mt-2 text-xs text-slate-500">Демонстрационный документ. Не является фискальным чеком.</p>
        </div>
        <div className="divide-y divide-dashed divide-slate-200">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between gap-4 py-3 text-sm">
              <span className="min-w-0 break-words text-slate-700">{item.clientName}<span className="block text-xs text-slate-500">{item.quantity} {item.unit}</span></span>
              <span className="shrink-0 tabular-nums text-slate-900">{item.lineTotalKopecks === null ? '—' : formatMoney(item.lineTotalKopecks)}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between border-t border-dashed border-slate-400 pt-4 text-base font-bold text-slate-950"><span>Итого оплачено</span><span className="tabular-nums">{formatMoney(totalKopecks)}</span></div>
        <div className="mt-6 flex gap-3 print:hidden">
          <button type="button" onClick={() => window.print()} className="min-h-11 flex-1 rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900">Печать / Сохранить как PDF</button>
          <button type="button" onClick={onClose} className="min-h-11 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">Закрыть</button>
        </div>
      </div>
    </div>
  );
}
