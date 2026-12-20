import type { Invoice } from '../types/order';
import { formatMoney } from '../utils/formatMoney';

interface PaymentBlockProps {
  totalKopecks: number;
  invoice: Invoice;
  isProcessing: boolean;
  isPaid: boolean;
  onPay: () => void;
  onReceipt: () => void;
}

export function PaymentBlock({ totalKopecks, invoice, isProcessing, isPaid, onPay, onReceipt }: PaymentBlockProps) {
  return (
    <section aria-labelledby="payment-block-heading" className="rounded-xl border border-blue-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 id="payment-block-heading" className="text-xl font-semibold text-blue-800">Оплата заказа</h2>
      <p className="mt-1 text-sm text-slate-600">Состав подтверждён: 9 позиций</p>
      <p className="mt-5 text-3xl font-semibold tabular-nums text-slate-950">{formatMoney(totalKopecks)}</p>
      <p className="mt-1 text-sm text-slate-500">Сумма по подтверждённым позициям</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href={`${import.meta.env.BASE_URL}${invoice.filename}`} download={invoice.filename} className="inline-flex min-h-11 items-center justify-center rounded-md border border-blue-800 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-50">Скачать счёт (PDF)</a>
        {isPaid ? (
          <button type="button" onClick={onReceipt} className="inline-flex min-h-11 items-center justify-center rounded-md bg-emerald-700 px-6 py-2 text-sm font-semibold text-white hover:bg-emerald-800">Скачать чек об оплате (PDF)</button>
        ) : (
          <button type="button" disabled={isProcessing} onClick={onPay} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-blue-800 px-6 py-2 text-sm font-semibold text-white hover:bg-blue-900 disabled:cursor-not-allowed disabled:bg-blue-600">
            {isProcessing && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
            {isProcessing ? 'Обработка платежа...' : 'Оплатить заказ'}
          </button>
        )}
      </div>
      <p className="mt-4 text-xs text-slate-500">Демонстрационная оплата. Реальное списание средств не выполняется. {invoice.note}</p>
    </section>
  );
}
