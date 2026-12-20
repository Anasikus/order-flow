import type { PaymentStatusCode, ProcessingStage } from '../types/order';

interface PaymentStatusProps {
  status: PaymentStatusCode;
  demoState: ProcessingStage;
}

export function PaymentStatus({ status, demoState }: PaymentStatusProps) {
  const isPaid = status === 'paid';
  const invoiceIssued = demoState === 'invoice_issued' || demoState === 'fulfillment';

  return (
    <section aria-labelledby="payment-heading" className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
      <h2 id="payment-heading" className="text-sm font-semibold text-slate-900">Оплата</h2>
      <span
        className={`mt-3 inline-flex rounded-md border px-2.5 py-1 text-sm font-medium ${
          isPaid
            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
            : 'border-amber-200 bg-amber-50 text-amber-800'
        }`}
      >
        {isPaid ? 'Оплачено' : 'Не оплачено'}
      </span>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        {isPaid
          ? 'Оплата получена.'
          : invoiceIssued
            ? 'Счёт выставлен. После оплаты мы организуем отгрузку.'
            : 'Оплата не требуется до выставления счёта.'}
      </p>
    </section>
  );
}
