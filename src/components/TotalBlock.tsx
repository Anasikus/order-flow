import { formatMoney } from '../utils/formatMoney';

interface TotalBlockProps {
  totalKopecks: number;
  processedCount: number;
  totalCount: number;
  isFinal?: boolean;
}

export function TotalBlock({ totalKopecks, processedCount, totalCount, isFinal = false }: TotalBlockProps) {
  return (
    <section aria-labelledby="total-heading" className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
      <h2 id="total-heading" className="text-sm font-semibold text-slate-600">{isFinal ? 'Сумма предложения' : 'Предварительная сумма'}</h2>
      <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums text-slate-950">
        {formatMoney(totalKopecks)}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        {isFinal ? `Учтены ${processedCount} подтверждаемых позиций.` : `Учтены ${processedCount} из ${totalCount} позиций. Итог может измениться после решения по оставшейся позиции.`}
      </p>
    </section>
  );
}
