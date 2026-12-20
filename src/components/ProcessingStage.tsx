import { getStageIndex, processingStages } from '../data/processingStages';
import type { ProcessingStage } from '../types/order';

interface ProcessingStageProps {
  demoState: ProcessingStage;
  message?: string;
}

export function ProcessingStage({ demoState, message }: ProcessingStageProps) {
  const stage = processingStages[getStageIndex(demoState)];

  return (
    <section aria-labelledby="next-action-heading" className="rounded-lg border border-blue-200 bg-blue-50 p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Текущий этап</p>
      <h2 className="mt-1 text-lg font-semibold text-slate-950">{stage.label}</h2>
      <h3 id="next-action-heading" className="mt-5 text-sm font-semibold text-slate-800">
        Что дальше
      </h3>
      <p className="mt-1 text-sm leading-6 text-slate-700">{message ?? stage.nextAction}</p>
    </section>
  );
}
