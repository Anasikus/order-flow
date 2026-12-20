import type { Invoice } from '../types/order';

interface InvoiceBlockProps {
  invoice: Invoice;
}

export function InvoiceBlock({ invoice }: InvoiceBlockProps) {
  const invoiceHref = `${import.meta.env.BASE_URL}${invoice.filename}`;

  return (
    <section aria-labelledby="invoice-heading" className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
      <h2 id="invoice-heading" className="text-lg font-semibold text-slate-950">Счёт</h2>
      <p className="mt-1 text-sm text-slate-600">№ {invoice.number}</p>
      <a
        href={invoiceHref}
        download={invoice.filename}
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
      >
        Скачать PDF-счёт
      </a>
      {invoice.isTraining && <p className="mt-3 text-xs leading-5 text-slate-500">{invoice.note}</p>}
    </section>
  );
}
