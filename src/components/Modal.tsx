import { useEffect, useRef } from 'react';

interface ModalProps {
  kind: 'item' | 'success';
  onClose: () => void;
  onCancelOrder?: () => void;
  onContinue?: () => void;
}

export function Modal({ kind, onClose, onCancelOrder, onContinue }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div ref={dialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="modal-title" className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl outline-none">
        {kind === 'item' ? (
          <>
            <h2 id="modal-title" className="text-xl font-semibold text-slate-950">Товар временно отсутствует на складе</h2>
            <p className="mt-3 text-base leading-7 text-slate-700">Тройник DN160/110 45° (4 шт.) сейчас недоступен. Продолжить оформление заявки без этой позиции?</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button type="button" onClick={onCancelOrder} className="min-h-11 rounded-md border border-slate-300 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200">Отменить заявку</button>
              <button type="button" onClick={onContinue} className="min-h-11 rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900">Продолжить без этой позиции</button>
            </div>
            <button type="button" onClick={onClose} className="mt-4 text-sm text-slate-500 underline-offset-2 hover:underline">Вернуться к заявке</button>
          </>
        ) : (
          <>
            <h2 id="modal-title" className="text-xl font-semibold text-emerald-800">Оплата прошла успешно!</h2>
            <p className="mt-3 text-base leading-7 text-slate-700">Заказ передан в работу. Менеджер свяжется с вами для уточнения сроков отгрузки.</p>
            <button type="button" onClick={onClose} className="mt-6 min-h-11 rounded-md bg-blue-800 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-900">Понятно</button>
          </>
        )}
      </div>
    </div>
  );
}
