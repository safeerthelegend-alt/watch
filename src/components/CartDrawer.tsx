import { useState, useRef, FormEvent } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ShoppingBag,
  MessageCircle,
  Copy,
  Check,
} from 'lucide-react';
import { WatchProduct } from '../data/watches';
import { WatchImage } from './WatchImage';
import {
  WHATSAPP_DISPLAY_NUMBER,
  buildWhatsAppUrl,
  formatWhatsAppOrderMessage,
} from '../utils/whatsapp';

export interface CartItem {
  product: WatchProduct;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 300;

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [orderNumber, setOrderNumber] = useState('CL-4082');
  const [orderSummaryTotal, setOrderSummaryTotal] = useState(0);
  const [orderSummaryCount, setOrderSummaryCount] = useState(0);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [orderMessageText, setOrderMessageText] = useState('');
  const [copied, setCopied] = useState(false);

  const hiddenWhatsappLinkRef = useRef<HTMLAnchorElement>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 25;
  const total = subtotal + shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  function handleClose() {
    if (checkoutStep === 'confirmed') {
      setCheckoutStep('bag');
      setCopied(false);
    }
    onClose();
  }

  function handleCompleteOrder(e: FormEvent) {
    e.preventDefault();
    const generatedNum = `CL-${Math.floor(4000 + Math.random() * 5999)}`;
    const message = formatWhatsAppOrderMessage({
      orderNumber: generatedNum,
      items,
      subtotal,
      shippingFee,
      total,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim() || undefined,
      shippingAddress: shippingAddress.trim(),
    });
    const url = buildWhatsAppUrl(message);

    setOrderNumber(generatedNum);
    setOrderSummaryTotal(total);
    setOrderSummaryCount(totalCount);
    setOrderMessageText(message);
    setWhatsappUrl(url);
    setCopied(false);
    setCheckoutStep('confirmed');
    onClearCart();

    if (hiddenWhatsappLinkRef.current) {
      hiddenWhatsappLinkRef.current.href = url;
      hiddenWhatsappLinkRef.current.click();
    }
  }

  async function handleCopyMessage() {
    if (!orderMessageText) return;
    try {
      await navigator.clipboard.writeText(orderMessageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="fixed inset-0 bg-black/55 transition-opacity"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Hidden anchor triggered directly during form submit user gesture (avoids window.open) */}
      <a
        ref={hiddenWhatsappLinkRef}
        href={whatsappUrl || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden"
        aria-hidden="true"
      >
        WhatsApp Redirect
      </a>

      <aside className="relative z-10 w-full max-w-md bg-[#F6F4EF] text-[#171715] h-full flex flex-col shadow-2xl border-l border-[#E2DDD3]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E2DDD3] flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8A6929]" strokeWidth={1.75} />
            <h2 className="font-display text-2xl font-medium tracking-tight">
              {checkoutStep === 'confirmed'
                ? 'Order Confirmed'
                : checkoutStep === 'checkout'
                  ? 'WhatsApp Checkout'
                  : `Your Bag (${totalCount})`}
            </h2>
          </div>

          <button
            onClick={handleClose}
            className="p-2 text-[#5C5850] hover:text-[#171715] transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {checkoutStep === 'confirmed' ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-center">
            <div className="bg-white border border-[#E2DDD3] p-6">
              <div className="flex items-center gap-2.5 text-[#171715]">
                <CheckCircle2 className="w-6 h-6 text-[#8A6929] shrink-0" />
                <span className="text-xs uppercase tracking-widest text-[#8A6929] font-semibold">
                  Order #{orderNumber} Confirmed
                </span>
              </div>

              <h3 className="font-display text-2xl mt-3">Send Directly to WhatsApp</h3>
              <p className="text-sm text-[#5C5850] mt-2 leading-6">
                Thank you, {customerName || 'Collector'}. Your order for{' '}
                <span className="tabular-nums font-medium text-[#171715]">
                  {orderSummaryCount} {orderSummaryCount === 1 ? 'timepiece' : 'timepieces'} ($
                  {orderSummaryTotal.toLocaleString()})
                </span>{' '}
                is formatted for direct DM to WhatsApp{' '}
                <span className="tabular-nums font-medium text-[#171715]">{WHATSAPP_DISPLAY_NUMBER}</span>.
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#1F6B48] text-white py-3.5 px-5 text-xs uppercase tracking-widest font-semibold hover:bg-[#19573A] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Order on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="w-full border border-[#DCD6CB] bg-[#FAF9F6] text-[#171715] py-3 px-4 text-xs uppercase tracking-widest font-medium hover:border-[#171715] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#8A6929]" /> Order Summary Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy Order Message
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E8E4DB] text-xs text-[#5C5850] space-y-1.5">
                <p>Recipient · WhatsApp {WHATSAPP_DISPLAY_NUMBER}</p>
                <p>Dispatch Window · Within 24 business hours of DM confirmation</p>
              </div>

              <button
                onClick={() => {
                  setCheckoutStep('bag');
                  onClose();
                }}
                className="w-full mt-5 bg-[#171715] text-[#F6F4EF] py-3.5 px-5 text-xs uppercase tracking-widest font-medium hover:bg-[#C8A96A] hover:text-[#141413] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-10 h-10 text-[#B5AEA2] mb-4" strokeWidth={1.3} />
            <h3 className="font-display text-2xl text-[#171715]">Your bag is empty</h3>
            <p className="text-sm text-[#5C5850] mt-2 max-w-xs leading-6">
              Explore our automatic, chronograph, and classic dress timepieces to begin your order.
            </p>
            <button
              onClick={handleClose}
              className="mt-6 bg-[#171715] text-[#F6F4EF] px-6 py-3 text-xs uppercase tracking-widest font-medium hover:bg-[#C8A96A] hover:text-[#141413] transition-colors cursor-pointer whitespace-nowrap"
            >
              Browse Collection
            </button>
          </div>
        ) : checkoutStep === 'checkout' ? (
          <form onSubmit={handleCompleteOrder} className="flex-1 flex flex-col overflow-y-auto">
            <div className="p-6 space-y-4 flex-1">
              <div className="bg-white border border-[#E2DDD3] p-4 flex items-center justify-between text-sm">
                <span className="text-[#5C5850]">
                  {totalCount} {totalCount === 1 ? 'Timepiece' : 'Timepieces'}
                </span>
                <span className="font-semibold tabular-nums">${total.toLocaleString()}</span>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C5850] mb-1.5" htmlFor="checkout-name">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ali Khan"
                  className="w-full bg-white border border-[#DCD6CB] px-3.5 py-2.5 text-sm outline-none focus:border-[#171715]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C5850] mb-1.5" htmlFor="checkout-phone">
                  Phone / WhatsApp Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="0300 1234567"
                  className="w-full bg-white border border-[#DCD6CB] px-3.5 py-2.5 text-sm outline-none focus:border-[#171715]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C5850] mb-1.5" htmlFor="checkout-email">
                  Email Address (Optional)
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="ali@example.com"
                  className="w-full bg-white border border-[#DCD6CB] px-3.5 py-2.5 text-sm outline-none focus:border-[#171715]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#5C5850] mb-1.5" htmlFor="checkout-address">
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  required
                  rows={3}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="House 14, Street 6, DHA Phase 6, Lahore"
                  className="w-full bg-white border border-[#DCD6CB] px-3.5 py-2.5 text-sm outline-none focus:border-[#171715] resize-none"
                />
              </div>

              <p className="text-xs text-[#5C5850] leading-5">
                Confirming opens a direct WhatsApp DM to <strong className="text-[#171715] tabular-nums">{WHATSAPP_DISPLAY_NUMBER}</strong> with your itemized order details.
              </p>
            </div>

            <div className="p-6 border-t border-[#E2DDD3] bg-white space-y-3">
              <button
                type="submit"
                className="w-full bg-[#C8A96A] text-[#141413] py-3.5 px-5 text-xs uppercase tracking-widest font-semibold hover:bg-[#B89858] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                Confirm &amp; Send on WhatsApp · ${total.toLocaleString()} <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCheckoutStep('bag')}
                className="w-full py-2.5 text-xs uppercase tracking-widest text-[#5C5850] hover:text-[#171715] transition-colors cursor-pointer"
              >
                Back to Bag
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Free shipping progress */}
            <div className="px-6 py-3.5 bg-[#EFECE5] border-b border-[#E2DDD3]">
              <p className="text-xs text-[#171715]">
                {remainingForFreeShipping === 0 ? (
                  <span>Complimentary insured shipping unlocked.</span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">${remainingForFreeShipping}</strong> more for complimentary insured shipping.
                  </span>
                )}
              </p>
              <div className="mt-2 h-1 w-full bg-[#DCD6CB] overflow-hidden">
                <div
                  className="h-full bg-[#8A6929] transition-all duration-200"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            {/* Item list */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#E5E0D6] px-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-5 flex gap-4">
                  <div className="w-24 h-20 shrink-0 bg-white border border-[#E5E0D6] overflow-hidden">
                    <WatchImage watch={product} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#8A6929]">
                          {product.category}
                        </p>
                        <h3 className="font-display text-lg font-medium text-[#171715] leading-snug truncate">
                          {product.name}
                        </h3>
                      </div>
                      <p className="text-sm font-semibold tabular-nums shrink-0">
                        ${(product.price * quantity).toLocaleString()}
                      </p>
                    </div>

                    <p className="text-xs text-[#5C5850] mt-0.5">{product.caseSize} · {product.strap}</p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#DCD6CB] bg-white">
                        <button
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="w-8 h-8 flex items-center justify-center text-[#5C5850] hover:text-[#171715] cursor-pointer"
                          aria-label={`Decrease ${product.name} quantity`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#5C5850] hover:text-[#171715] cursor-pointer"
                          aria-label={`Increase ${product.name} quantity`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(product.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#5C5850] hover:text-[#171715] transition-colors cursor-pointer"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-[#E2DDD3] bg-white space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#5C5850]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#5C5850]">
                  <span>Insured Shipping</span>
                  <span className="tabular-nums">{shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}</span>
                </div>
                <div className="flex justify-between text-base font-semibold pt-2 border-t border-[#ECE8DF]">
                  <span>Total</span>
                  <span className="tabular-nums">${total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setCheckoutStep('checkout')}
                className="w-full bg-[#171715] text-[#F6F4EF] py-3.5 px-5 text-xs uppercase tracking-widest font-medium hover:bg-[#C8A96A] hover:text-[#141413] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onClearCart}
                className="w-full py-1.5 text-xs text-[#5C5850] hover:text-[#171715] underline underline-offset-4 cursor-pointer"
              >
                Clear Shopping Bag
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
