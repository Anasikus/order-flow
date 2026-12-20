import { useState } from 'react';
import { DemoSwitcher } from './components/DemoSwitcher';
import { Header } from './components/Header';
import { InvoiceBlock } from './components/InvoiceBlock';
import { Layout } from './components/Layout';
import { ItemsCards } from './components/ItemsCards';
import { ItemsTable } from './components/ItemsTable';
import { OrderMeta } from './components/OrderMeta';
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
const matchedTotalKopecks = getMatchedTotalKopecks(order.items);

if (matchedTotalKopecks !== order.totalKopecks) {
  throw new Error('Сумма подобранных позиций не совпадает с итогом заявки.');
}

function App() {
  const [demoState, setDemoState] = useState<ProcessingStageCode>('matching');

  return (
    <Layout>
      <Header
        orderNumber={order.number}
        processedCount={order.processedCount}
        totalCount={order.totalCount}
        stageLabel={processingStages[getStageIndex(demoState)].label}
      />
      <div className="mt-6 lg:mt-8">
        <OrderMeta payer={order.payer} />
      </div>
      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:mt-8 lg:p-6">
        <StatusStepper demoState={demoState} />
        <StatusStepperMobile demoState={demoState} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
        <ProcessingStage demoState={demoState} />
        <PaymentStatus status={order.paymentStatus} demoState={demoState} />
      </div>
      <section aria-labelledby="items-heading" className="mt-6 lg:mt-8">
        <div className="mb-4">
          <h2 id="items-heading" className="text-xl font-semibold text-slate-950">Товары в заявке</h2>
          <p className="mt-1 text-sm text-slate-600">Подобрано {order.processedCount} из {order.totalCount} позиций</p>
        </div>
        <ItemsTable items={order.items} />
        <ItemsCards items={order.items} />
      </section>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <TotalBlock
          totalKopecks={matchedTotalKopecks}
          processedCount={order.processedCount}
          totalCount={order.totalCount}
        />
        <InvoiceBlock invoice={order.invoice} />
      </div>
      <div className="mt-6 lg:mt-8">
        <DemoSwitcher demoState={demoState} onChange={setDemoState} />
      </div>
    </Layout>
  );
}

export default App;
