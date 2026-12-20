interface HeaderProps {
  orderNumber: string;
  processedCount: number;
  totalCount: number;
  stageLabel: string;
  date?: string;
}

export function Header({ orderNumber, processedCount, totalCount, stageLabel, date }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 pb-6 lg:pb-8">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
        Кабинет покупателя
      </p>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-blue-800 sm:text-3xl">
            Заявка № {orderNumber}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Дата заявки: {date ?? 'не указана'}
          </p>
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <span className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700">
            {stageLabel}
          </span>
          <p className="text-sm text-slate-600">
            Подобрано {processedCount} из {totalCount} позиций
          </p>
        </div>
      </div>
    </header>
  );
}
