import { getStageIndex, processingStages } from '../data/processingStages';
import type { ProcessingStage } from '../types/order';

interface StatusStepperMobileProps {
  demoState: ProcessingStage;
}

export function StatusStepperMobile({ demoState }: StatusStepperMobileProps) {
  const currentIndex = getStageIndex(demoState);
  const currentStage = processingStages[currentIndex];

  return (
    <div className="lg:hidden" aria-label="Этап обработки заявки">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Этап {currentIndex + 1} из {processingStages.length}
      </p>
      <p className="mt-2 text-base font-semibold text-blue-700" aria-current="step">
        {currentStage.label}
      </p>
      <div className="mt-4 grid grid-cols-5 gap-1.5" aria-hidden="true">
        {processingStages.map((stage, index) => (
          <span
            key={stage.id}
            className={`h-1.5 rounded-full ${
              index < currentIndex
                ? 'bg-emerald-600'
                : index === currentIndex
                  ? 'bg-blue-600'
                  : 'bg-slate-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
