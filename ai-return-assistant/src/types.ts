export type ConversationStatus = 'idle' | 'collecting-info' | 'processing' | 'complete';

export type ReturnReason = 'defective' | 'wrong-item' | 'wrong-size' | 'changed-mind' | 'damaged' | 'other';

export type ReturnDecision = 'approved' | 'exchange-offered' | 'needs-review' | 'rejected';

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  orderDate: string;
  items: OrderItem[];
  total: number;
  status: 'delivered' | 'in-transit' | 'processing';
}

export interface OrderItem {
  id: string;
  name: string;
  variant: string;
  quantity: number;
  price: number;
  sku: string;
  imageUrl?: string;
}

export interface ReturnRequest {
  orderId: string;
  itemIds: string[];
  reason: ReturnReason;
  description: string;
  preferExchange: boolean;
  photos?: string[];
}

export interface ReturnLabel {
  trackingNumber: string;
  carrier: string;
  labelUrl: string;
  returnAddress: string;
  estimatedRefund: number;
  refundMethod: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ConversationState {
  orderId?: string;
  selectedItems?: string[];
  reason?: ReturnReason;
  description?: string;
  preferExchange?: boolean;
  photos?: string[];
}

export interface ReturnDecisionResult {
  decision: ReturnDecision;
  reasoning: string;
  label?: ReturnLabel;
  alternatives?: string[];
  empathyMessage: string;
}
