import { useEffect, useReducer } from 'react';
import { Header } from './components/Header';
import { ItemsCards } from './components/ItemsCards';
import { ItemsTable } from './components/ItemsTable';
import { Layout } from './components/Layout';
import { Modal } from './components/Modal';
import { OrderMeta } from './components/OrderMeta';
import { PaymentBlock } from './components/PaymentBlock';
import { PaymentStatus } from './components/PaymentStatus';
import { ProcessingStage } from './components/ProcessingStage';
import { StatusStepper } from './components/StatusStepper';
import { StatusStepperMobile } from './components/StatusStepperMobile';
import { TotalBlock } from './components/TotalBlock';
import orderData from './data/order.json';
import { getStageIndex, processingStages } from './data/processingStages';
import type { Order, ProcessingStage as ProcessingStageCode } from './types/order';
import { getMatchedTotalKopecks } from './utils/orderTotals';

const order = orderData as Order;
const matchedItems = order.items.filter((item) => item.status === 'matched');
const matchedIds = matchedItems.map((item) => item.id);
const matchedTotalKopecks = getMatchedTotalKopecks(order.items);

if (matchedTotalKopecks !== order.totalKopecks) {
  throw new Error('Сумма подобранных позиций не совпадает с итогом заявки.');
}

type Phase = 'matching' | 'proposal' | 'invoice' | 'payment_processing' | 'fulfillment' | 'cancelled';
type ModalKind = 'item' | 'success' | null;

interface DemoState {
  phase: Phase;
  isSimulating: boolean;
  hasStarted: boolean;
  revealedIds: number[];
  modal: ModalKind;
  itemsExpanded: boolean;
}

type Action =
  | { type: 'START' }
  | { type: 'REVEAL'; id: number }
  | { type: 'OPEN_ITEM' }
  | { type: 'CLOSE_MODAL' }
  | { type: 'RESOLVE_ITEM' }
  | { type: 'CANCEL_ORDER' }
  | { type: 'CONFIRM_ORDER' }
  | { type: 'TOGGLE_ITEMS' }
  | { type: 'PAY_START' }
  | { type: 'PAY_SUCCESS' }
  | { type: 'RESET' };

const initialState: DemoState = {
  phase: 'matching',
  isSimulating: false,
  hasStarted: false,
  revealedIds: [],
  modal: null,
  itemsExpanded: false,
};

function reducer(state: DemoState, action: Action): DemoState {
  switch (action.type) {
    case 'START':
      return state.phase === 'matching' && !state.hasStarted
        ? { ...state, isSimulating: true, hasStarted: true }
        : state;
    case 'REVEAL': {
      if (state.phase !== 'matching' || !state.isSimulating || state.revealedIds.includes(action.id)) return state;
      const revealedIds = [...state.revealedIds, action.id];
      return { ...state, revealedIds, isSimulating: revealedIds.length < matchedIds.length };
    }
    case 'OPEN_ITEM':
      return state.phase === 'matching' ? { ...state, modal: 'item' } : state;
    case 'CLOSE_MODAL':
      return { ...state, modal: null };
    case 'RESOLVE_ITEM':
      return state.phase === 'matching'
        ? { ...state, phase: 'proposal', isSimulating: false, revealedIds: matchedIds, modal: null }
        : state;
    case 'CANCEL_ORDER':
      return { ...state, phase: 'cancelled', isSimulating: false, modal: null };
    case 'CONFIRM_ORDER':
      return state.phase === 'proposal' ? { ...state, phase: 'invoice', itemsExpanded: false } : state;
    case 'TOGGLE_ITEMS':
      return { ...state, itemsExpanded: !state.itemsExpanded };
    case 'PAY_START':
      return state.phase === 'invoice' ? { ...state, phase: 'payment_processing' } : state;
    case 'PAY_SUCCESS':
      return state.phase === 'payment_processing' ? { ...state, phase: 'fulfillment', modal: 'success' } : state;
    case 'RESET':
      return initialState;
  }
}

function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (state.phase !== 'matching' || !state.isSimulating) return;
    const shuffledIds = [...matchedIds].sort(() => Math.random() - 0.5);
    const timers = shuffledIds.map((id, index) => window.setTimeout(
      () => dispatch({ type: 'REVEAL', id }),
      350 + index * 380 + Math.floor(Math.random() * 220),
    ));
    return () => timers.forEach(window.clearTimeout);
  }, [state.phase, state.isSimulating]);

  useEffect(() => {
    if (state.phase !== 'payment_processing') return;
    const timer = window.setTimeout(() => dispatch({ type: 'PAY_SUCCESS' }), 2000);
    return () => window.clearTimeout(timer);
  }, [state.phase]);

  const isResolved = state.phase !== 'matching' && state.phase !== 'cancelled';
  const showPayment = state.phase === 'invoice' || state.phase === 'payment_processing' || state.phase === 'fulfillment';
  const visibleItems = isResolved ? matchedItems : order.items;
  const stage: ProcessingStageCode = state.phase === 'proposal'
    ? 'proposal_ready'
    : showPayment
      ? state.phase === 'fulfillment' ? 'fulfillment' : 'invoice_issued'
      : 'matching';
  const stageLabel = state.phase === 'cancelled' ? 'Заявка отменена' : processingStages[getStageIndex(stage)].label;
  const nextMessage = state.phase === 'matching'
    ? state.isSimulating
      ? `Подбираем товары: ${state.revealedIds.length} из ${matchedIds.length}. Позиция №10 ожидает решения по складу.`
      : state.revealedIds.length === matchedIds.length
        ? 'Девять товаров подобраны. Откройте позицию №10, чтобы решить, как продолжить.'
        : 'Запустите симуляцию подбора. Позицию №10 можно открыть для решения по складу.'
    : undefined;

  const itemsContent = (
    <>
      <ItemsTable items={visibleItems} revealedIds={state.revealedIds} onPendingClick={() => dispatch({ type: 'OPEN_ITEM' })} />
      <ItemsCards items={visibleItems} revealedIds={state.revealedIds} onPendingClick={() => dispatch({ type: 'OPEN_ITEM' })} />
    </>
  );

  return (
    <Layout>
      <div className="flex justify-end">
        <button type="button" onClick={() => dispatch({ type: 'RESET' })} className="text-xs text-slate-500 underline-offset-2 hover:text-blue-800 hover:underline">Перезапустить симуляцию</button>
      </div>
      <Header orderNumber={order.number} processedCount={state.revealedIds.length} totalCount={isResolved ? matchedIds.length : order.totalCount} stageLabel={stageLabel} />
      <div className="mt-6 lg:mt-8"><OrderMeta payer={order.payer} /></div>
      {state.phase === 'cancelled' ? (
        <section className="mt-6 rounded-lg border border-slate-300 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">Заявка отменена</h2>
          <p className="mt-2 text-sm text-slate-600">Это демонстрационное состояние. Чтобы пройти сценарий заново, перезапустите симуляцию.</p>
        </section>
      ) : (
        <>
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:mt-8 lg:p-6">
            <StatusStepper demoState={stage} />
            <StatusStepperMobile demoState={stage} />
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
            <ProcessingStage demoState={stage} message={nextMessage} />
            <PaymentStatus status={state.phase === 'fulfillment' ? 'paid' : 'unpaid'} demoState={stage} />
          </div>
          {state.phase === 'matching' && !state.hasStarted && (
            <button type="button" onClick={() => dispatch({ type: 'START' })} className="mt-6 min-h-11 rounded-md bg-blue-800 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-900">Запустить симуляцию подбора</button>
          )}
          {showPayment && <div className="mt-6 lg:mt-8"><PaymentBlock totalKopecks={matchedTotalKopecks} invoice={order.invoice} isProcessing={state.phase === 'payment_processing'} isPaid={state.phase === 'fulfillment'} onPay={() => dispatch({ type: 'PAY_START' })} /></div>}
          {!showPayment && (
            <section aria-labelledby="items-heading" className="mt-6 lg:mt-8">
              <h2 id="items-heading" className="mb-4 text-xl font-semibold text-slate-950">Товары в заявке</h2>
              {itemsContent}
            </section>
          )}
          {state.phase === 'matching' && state.revealedIds.length === matchedIds.length && (
            <div className="mt-6"><TotalBlock totalKopecks={matchedTotalKopecks} processedCount={matchedIds.length} totalCount={order.totalCount} /></div>
          )}
          {state.phase === 'proposal' && (
            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <TotalBlock totalKopecks={matchedTotalKopecks} processedCount={matchedIds.length} totalCount={matchedIds.length} isFinal />
              <div className="rounded-lg border border-blue-200 bg-white p-5 sm:p-6">
                <p className="text-sm text-slate-600">Позиция №10 исключена. Проверьте предложение и подтвердите состав.</p>
                <button type="button" onClick={() => dispatch({ type: 'CONFIRM_ORDER' })} className="mt-4 min-h-11 rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900">Проверить и подтвердить состав заказа</button>
              </div>
            </div>
          )}
          {showPayment && (
            <section className="mt-8 rounded-lg border border-slate-200 bg-white shadow-sm">
              <h2>
                <button type="button" aria-expanded={state.itemsExpanded} onClick={() => dispatch({ type: 'TOGGLE_ITEMS' })} className="flex w-full items-center justify-between p-5 text-left text-base font-semibold text-slate-900 hover:bg-slate-50">
                  Состав заказа (9 позиций) <span aria-hidden="true">{state.itemsExpanded ? '▲' : '▼'}</span>
                </button>
              </h2>
              <div className={`grid transition-all duration-500 ease-in-out ${state.itemsExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden"><div className="p-4 pt-0">{itemsContent}</div></div>
              </div>
            </section>
          )}
        </>
      )}
      {state.modal && <Modal kind={state.modal} onClose={() => dispatch({ type: 'CLOSE_MODAL' })} onCancelOrder={() => dispatch({ type: 'CANCEL_ORDER' })} onContinue={() => dispatch({ type: 'RESOLVE_ITEM' })} />}
    </Layout>
  );
}

export default App;
