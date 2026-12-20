import type { Payer } from '../types/order';

interface OrderMetaProps {
  payer: Payer;
}

export function OrderMeta({ payer }: OrderMetaProps) {
  return (
    <section aria-labelledby="payer-heading" className="rounded-lg border border-slate-200 bg-slate-100 p-5 sm:p-6">
      <div className="border-b border-slate-200 pb-4">
        <h2 id="payer-heading" className="text-lg font-semibold text-slate-900">
          Покупатель и плательщик
        </h2>
        <p className="mt-1 text-sm text-slate-500">Реквизиты из заявки</p>
      </div>
      <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2 lg:col-span-3">
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Организация</dt>
          <dd className="mt-1 text-base font-semibold text-slate-900">{payer.name}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">ИНН</dt>
          <dd className="mt-1 text-sm text-slate-800">{payer.inn}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">КПП</dt>
          <dd className="mt-1 text-sm text-slate-800">{payer.kpp}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Адрес</dt>
          <dd className="mt-1 break-words text-sm text-slate-800">{payer.address}</dd>
        </div>
        <div className="min-w-0 sm:col-span-2 lg:col-span-3">
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Email</dt>
          <dd className="mt-1 break-all text-sm">
            <a className="text-slate-800 decoration-slate-400 underline-offset-2 hover:text-blue-800 hover:underline" href={`mailto:${payer.email}`}>
              {payer.email}
            </a>
          </dd>
        </div>
      </dl>
      {payer.isFictional && (
        <p className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">{payer.note}</p>
      )}
    </section>
  );
}
