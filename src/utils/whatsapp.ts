import { WatchProduct } from '../data/watches';

export const WHATSAPP_DISPLAY_NUMBER = '03032218882';
export const WHATSAPP_INTL_NUMBER = '923032218882';

export interface OrderLineItem {
  product: WatchProduct;
  quantity: number;
}

export interface WhatsAppOrderPayload {
  orderNumber: string;
  items: OrderLineItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress: string;
}

export function formatWhatsAppOrderMessage(payload: WhatsAppOrderPayload): string {
  const itemLines = payload.items
    .map(
      ({ product, quantity }) =>
        `- ${quantity}x ${product.name} (${product.category}) — $${(
          product.price * quantity
        ).toLocaleString()}`
    )
    .join('\n');

  const shippingLabel =
    payload.shippingFee === 0 ? 'Complimentary' : `$${payload.shippingFee}`;

  const lines = [
    'Hello Chrono Luxe, I would like to confirm my order:',
    '',
    `Order ID: #${payload.orderNumber}`,
    'Items:',
    itemLines,
    '',
    `Subtotal: $${payload.subtotal.toLocaleString()}`,
    `Shipping: ${shippingLabel}`,
    `Total: $${payload.total.toLocaleString()}`,
    '',
    'Customer Details:',
    `Name: ${payload.customerName}`,
    `Phone: ${payload.customerPhone}`,
    ...(payload.customerEmail ? [`Email: ${payload.customerEmail}`] : []),
    `Address: ${payload.shippingAddress}`,
  ];

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_INTL_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildSingleWatchWhatsAppUrl(watch: WatchProduct): string {
  const message = [
    'Hello Chrono Luxe, I would like to order this timepiece:',
    '',
    `Model: ${watch.name} (${watch.category})`,
    `Price: $${watch.price.toLocaleString()}`,
    `Specs: ${watch.caseSize} · ${watch.movement}`,
  ].join('\n');

  return buildWhatsAppUrl(message);
}
