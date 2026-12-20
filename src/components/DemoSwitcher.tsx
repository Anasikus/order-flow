import { processingStages } from '../data/processingStages';
import type { ProcessingStage } from '../types/order';

interface DemoSwitcherProps {
  demoState: ProcessingStage;
  onChange: (stage: ProcessingStage) => void;
}

export function DemoSwitcher({ demoState, onChange }: DemoSwitcherProps) {
  return (
    <section aria-labelledby="demo-heading" className="rounded-lg border border-dashed border-slate-300 bg-slate-100 p-5 sm:p-6">
      <h2 id="demo-heading" className="text-sm font-semibold text-slate-900">Демонстрация этапов</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">Переключите этап, чтобы увидеть, как меняется статус заявки.</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5" aria-label="Этап обработки">
        {processingStages.map((stage) => {
          const isActive = demoState === stage.id;

          return (
            <button
              key={stage.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(stage.id)}
              className={`min-h-11 rounded-md border px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
                isActive
                  ? 'border-blue-800 bg-blue-800 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              {stage.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
