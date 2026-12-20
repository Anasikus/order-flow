export type ItemStatus = 'matched' | 'pending';

export type ProcessingStage =
  | 'draft'
  | 'received'
  | 'matching'
  | 'proposal_ready'
  | 'invoice_issued'
  | 'fulfillment';

export type PaymentStatusCode = 'unpaid' | 'paid';

export interface Payer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface Invoice {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface Item {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface Order {
  number: string;
  paymentStatus: PaymentStatusCode;
  processedCount: number;
  totalCount: number;
  currency: 'RUB';
  totalKopecks: number;
  payer: Payer;
  invoice: Invoice;
  items: Item[];
  processingNote: string;
}
