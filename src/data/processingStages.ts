import type { ProcessingStage } from '../types/order';

export interface StageDefinition {
  id: ProcessingStage;
  label: string;
  nextAction: string;
}

export const processingStages: readonly StageDefinition[] = [
  {
    id: 'draft',
    label: 'Черновик',
    nextAction: 'Проверьте список товаров и отправьте заявку.',
  },
  {
    id: 'received',
    label: 'Заявка получена',
    nextAction: 'Менеджер начнёт подбор товаров в течение рабочего дня.',
  },
  {
    id: 'matching',
    label: 'Подбираем товары',
    nextAction: 'Мы подобрали 9 из 10 позиций. Осталось оценить последнюю.',
  },
  {
    id: 'proposal_ready',
    label: 'Предложение готово',
    nextAction: 'Проверьте состав и итог. Если всё верно, счёт будет выставлен.',
  },
  {
    id: 'invoice_issued',
    label: 'Счёт выставлен',
    nextAction: 'Скачайте счёт и оплатите заказ. После оплаты мы организуем отгрузку.',
  },
  {
    id: 'fulfillment',
    label: 'Заказ передан в работу',
    nextAction: 'Менеджер свяжется с вами для согласования сроков отгрузки.',
  },
];

export function getStageIndex(stage: ProcessingStage): number {
  return processingStages.findIndex(({ id }) => id === stage);
}
