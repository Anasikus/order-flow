import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { ItemsCards } from './components/ItemsCards';
import { ItemsTable } from './components/ItemsTable';
import { Layout } from './components/Layout';
import { Modal } from './components/Modal';
import { OrderMeta } from './components/OrderMeta';
import { PaymentBlock } from './components/PaymentBlock';
import { PaymentStatus } from './components/PaymentStatus';
import { ProcessingStage } from './components/ProcessingStage';
import { ReceiptModal } from './components/ReceiptModal';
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

type Phase = 'draft' | 'received' | 'matching' | 'proposal' | 'invoice' | 'payment_processing' | 'fulfillment';
type ModalKind = 'item' | 'success' | null;

function shuffle(ids: number[]): number[] {
  const result = [...ids];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[randomIndex]] = [result[randomIndex], result[index]];
  }
  return result;
}

function App() {
  const [phase, setPhase] = useState<Phase>('draft');
  const [revealedIds, setRevealedIds] = useState<number[]>([]);
  const [modal, setModal] = useState<ModalKind>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [itemsExpanded, setItemsExpanded] = useState(false);

  useEffect(() => {
    if (phase !== 'received') return;
    const timer = window.setTimeout(() => setPhase('matching'), 5000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'matching') return;
    let delay = 0;
    const timers = shuffle(matchedIds).map((id) => {
      delay += 300 + Math.floor(Math.random() * 1201);
      return window.setTimeout(() => {
        setRevealedIds((current) => current.includes(id) ? current : [...current, id]);
      }, delay);
    });
    return () => timers.forEach(window.clearTimeout);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'payment_processing') return;
    const timer = window.setTimeout(() => {
      setPhase('fulfillment');
      setModal('success');
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const reset = () => {
    setPhase('draft');
    setRevealedIds([]);
    setModal(null);
    setReceiptOpen(false);
    setItemsExpanded(false);
  };

  const pendingActionable = phase === 'matching' && revealedIds.length === matchedIds.length;
  const isResolved = phase === 'proposal' || phase === 'invoice' || phase === 'payment_processing' || phase === 'fulfillment';
  const showPayment = phase === 'invoice' || phase === 'payment_processing' || phase === 'fulfillment';
  const raw = phase === 'draft' || phase === 'received';
  const visibleItems = isResolved ? matchedItems : order.items;
  const stage: ProcessingStageCode = phase === 'proposal'
    ? 'proposal_ready'
    : showPayment
      ? phase === 'fulfillment' ? 'fulfillment' : 'invoice_issued'
      : phase;
  const stageLabel = processingStages[getStageIndex(stage)].label;
  const nextMessage = phase === 'received'
    ? 'Проверка наличия на складах поставщиков...'
    : phase === 'matching'
      ? pendingActionable
        ? 'Девять товаров подобраны. Откройте позицию №10, чтобы решить, как продолжить.'
        : `Подобрано ${revealedIds.length} из 10 позиций. Проверяем предложения поставщиков.`
      : undefined;

  const itemsContent = (
    <>
      <ItemsTable items={visibleItems} revealedIds={revealedIds} raw={raw} pendingActionable={pendingActionable} onPendingClick={() => setModal('item')} />
      <ItemsCards items={visibleItems} revealedIds={revealedIds} raw={raw} pendingActionable={pendingActionable} onPendingClick={() => setModal('item')} />
    </>
  );

  return (
    <Layout>
      <Header orderNumber={order.number} processedCount={revealedIds.length} totalCount={isResolved ? matchedIds.length : order.totalCount} stageLabel={stageLabel} />
      <div className="mt-6 lg:mt-8"><OrderMeta payer={order.payer} /></div>
      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:mt-8 lg:p-6">
        <StatusStepper demoState={stage} />
        <StatusStepperMobile demoState={stage} />
      </div>
      <div className={`mt-4 grid gap-4 ${showPayment ? 'lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]' : ''}`}>
        <ProcessingStage demoState={stage} message={nextMessage} />
        {showPayment && <PaymentStatus status={phase === 'fulfillment' ? 'paid' : 'unpaid'} demoState={stage} />}
      </div>

      {showPayment && (
        <div className="mt-6 lg:mt-8">
          <PaymentBlock totalKopecks={matchedTotalKopecks} invoice={order.invoice} isProcessing={phase === 'payment_processing'} isPaid={phase === 'fulfillment'} onPay={() => setPhase('payment_processing')} onReceipt={() => setReceiptOpen(true)} />
        </div>
      )}

      {!showPayment && (
        <section aria-labelledby="items-heading" className={`mt-6 lg:mt-8 ${phase === 'proposal' ? 'animate-reveal' : ''}`}>
          <h2 id="items-heading" className="mb-4 text-xl font-semibold text-slate-950">Товары в заявке</h2>
          {itemsContent}
        </section>
      )}

      {phase === 'draft' && (
        <button type="button" onClick={() => setPhase('received')} className="mt-6 min-h-12 w-full rounded-md bg-blue-800 px-6 py-3 text-base font-semibold text-white hover:bg-blue-900 sm:w-auto">Создать и отправить заявку</button>
      )}

      {phase === 'matching' && pendingActionable && (
        <div className="mt-6"><TotalBlock totalKopecks={matchedTotalKopecks} processedCount={matchedIds.length} totalCount={order.totalCount} /></div>
      )}

      {phase === 'proposal' && (
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <TotalBlock totalKopecks={matchedTotalKopecks} processedCount={matchedIds.length} totalCount={matchedIds.length} isFinal />
          <div className="rounded-lg border border-blue-200 bg-white p-5 sm:p-6">
            <p className="text-sm text-slate-600">Позиция №10 исключена. Проверьте предложение и подтвердите состав.</p>
            <button type="button" onClick={() => { setPhase('invoice'); setItemsExpanded(false); }} className="mt-4 min-h-11 rounded-md bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900">Проверить и подтвердить состав заказа</button>
          </div>
        </div>
      )}

      {showPayment && (
        <section className="mt-8 rounded-lg border border-slate-200 bg-white shadow-sm">
          <h2>
            <button type="button" aria-expanded={itemsExpanded} onClick={() => setItemsExpanded((current) => !current)} className="flex w-full items-center justify-between p-5 text-left text-base font-semibold text-slate-900 hover:bg-slate-50">
              Состав заказа (9 позиций) <span aria-hidden="true">{itemsExpanded ? '▲' : '▼'}</span>
            </button>
          </h2>
          <div className={`grid transition-all duration-500 ease-in-out ${itemsExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
            <div className="overflow-hidden"><div className="p-4 pt-0">{itemsContent}</div></div>
          </div>
        </section>
      )}

      <div className="mt-10 border-t border-slate-200 pt-4 text-right">
        <button type="button" onClick={reset} className="text-xs text-slate-500 underline-offset-2 hover:text-blue-800 hover:underline">Перезапустить демо</button>
      </div>

      {modal && <Modal kind={modal} onClose={() => setModal(null)} onCancelOrder={reset} onContinue={() => { setModal(null); setPhase('proposal'); }} />}
      {receiptOpen && <ReceiptModal orderNumber={order.number} items={matchedItems} totalKopecks={matchedTotalKopecks} onClose={() => setReceiptOpen(false)} />}
    </Layout>
  );
}

export default App;

