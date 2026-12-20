import { getStageIndex, processingStages } from '../data/processingStages';
import type { ProcessingStage } from '../types/order';

interface StatusStepperProps {
  demoState: ProcessingStage;
}

export function StatusStepper({ demoState }: StatusStepperProps) {
  const currentIndex = getStageIndex(demoState);

  return (
    <nav aria-label="Этапы обработки заявки" className="hidden lg:block">
      <ol className="grid grid-cols-5 gap-2">
        {processingStages.map((stage, index) => {
          const isComplete = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <li
              key={stage.id}
              aria-current={isCurrent ? 'step' : undefined}
              className="min-w-0"
            >
              <div
                className={`mb-3 h-1 rounded-full ${
                  isComplete ? 'bg-emerald-600' : isCurrent ? 'bg-blue-600' : 'bg-slate-200'
                }`}
              />
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                    isComplete
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : isCurrent
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white text-slate-500'
                  }`}
                >
                  {isComplete ? '✓' : index + 1}
                </span>
                <span
                  className={`pt-1 text-sm leading-5 ${
                    isCurrent
                      ? 'font-semibold text-blue-700'
                      : isComplete
                        ? 'font-medium text-slate-700'
                        : 'text-slate-500'
                  }`}
                >
                  {stage.label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
