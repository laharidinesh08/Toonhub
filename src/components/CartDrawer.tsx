import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, ShieldCheck, Download, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { useState, FormEvent } from 'react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (toyId: string, delta: number) => void;
  onRemoveItem: (toyId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [shippingName, setShippingName] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [walletKey, setWalletKey] = useState('');
  const [authCertificateCode, setAuthCertificateCode] = useState('');

  // Calculate high precision totals
  const subtotal = items.reduce((acc, item) => acc + item.figurine.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% sales tax
  const shipping = subtotal > 150 ? 0 : 15.00; // Free shipping above $150
  const finalTotal = subtotal + tax + shipping;

  const handleCheckoutProc = (e: FormEvent) => {
    e.preventDefault();
    if (!shippingName.trim() || !shippingAddress.trim()) {
      alert('Please fill out shipping name and delivery address.');
      return;
    }
    // Generate a beautiful mock cryptographic verification signature code
    const secureCode = `TOON-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${Math.floor(
      100000 + Math.random() * 900000
    )}`;
    setAuthCertificateCode(secureCode);
    setCheckoutStep('success');
  };

  const resetCheckout = () => {
    onClearCart();
    setCheckoutStep('cart');
    setShippingName('');
    setShippingAddress('');
    setWalletKey('');
    setAuthCertificateCode('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop screen grey overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950 z-50 pointer-events-auto"
          />

          {/* Sizable Slide out Cart panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-lg bg-neutral-900 border-l border-white/5 shadow-2xl z-50 flex flex-col justify-between overflow-hidden"
          >
            {/* Header section container */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-neutral-950">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#f36494]" />
                <h3 className="font-display text-xl tracking-wider text-white uppercase">
                  {checkoutStep === 'cart' && `Your Gear Bag [${items.length}]`}
                  {checkoutStep === 'checkout' && 'Secure Checkout Portal'}
                  {checkoutStep === 'success' && 'Transaction Complete'}
                </h3>
              </div>
              <button
                id="close_cart_btn"
                onClick={onClose}
                className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center text-neutral-400 hover:text-white bg-neutral-900 hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Dynamic interactive body switcher */}
            <div className="flex-1 overflow-y-auto p-6 bg-neutral-900/40">
              <AnimatePresence mode="wait">
                {checkoutStep === 'cart' && (
                  <motion.div
                    key="cart-step"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-4 h-full"
                  >
                    {items.length === 0 ? (
                      <div className="flex-1 flex flex-col items-center justify-center py-20 text-center text-neutral-500">
                        <div className="w-16 h-16 rounded-full bg-neutral-950 border border-white/5 flex items-center justify-center mb-4">
                          <ShoppingBag className="w-6 h-6 text-neutral-700" />
                        </div>
                        <h4 className="font-display text-lg text-white mb-1 uppercase tracking-wider">YOUR BAG IS EMPTY</h4>
                        <p className="text-xs font-mono max-w-xs leading-normal">
                          Add our high-energy 3D figurines to checkout physical editions and blockchain mint receipts.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-col gap-4 max-h-[420px] overflow-y-auto pr-1">
                          {items.map((item) => (
                            <div
                              key={item.figurine.id}
                              className="flex gap-4 p-4 rounded-xl bg-neutral-950 border border-white/5 items-center justify-between"
                            >
                              {/* Thumbnail figurine image */}
                              <div
                                className="w-16 h-16 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center shrink-0 relative p-1"
                                style={{
                                  boxShadow: `inset 0 0 10px rgba(0, 0, 0, 0.8), 0 0 10px ${item.figurine.themeColor}1a`,
                                }}
                              >
                                <img
                                  src={item.figurine.imageUrl}
                                  alt={item.figurine.name}
                                  referrerPolicy="no-referrer"
                                  className="w-12 h-12 object-contain"
                                />
                              </div>

                              {/* Details info */}
                              <div className="flex-1 min-w-0">
                                <h4 className="font-display text-sm text-white tracking-widest truncate uppercase">
                                  {item.figurine.name}
                                </h4>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span
                                    style={{ backgroundColor: item.figurine.themeColor, color: '#131313' }}
                                    className="text-[8px] font-mono font-bold px-1 py-0.5 rounded uppercase"
                                  >
                                    {item.figurine.rarity}
                                  </span>
                                  <span className="text-[10px] font-mono text-neutral-500">
                                    ${item.figurine.price} ea
                                  </span>
                                </div>
                              </div>

                              {/* Interactive count adjustments */}
                              <div className="flex items-center gap-3">
                                <div className="flex items-center bg-neutral-900 border border-white/5 rounded-md p-1">
                                  <button
                                    onClick={() => onUpdateQuantity(item.figurine.id, -1)}
                                    className="w-5 h-5 flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer active:scale-90"
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="w-6 text-center font-display text-white text-xs">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.figurine.id, 1)}
                                    className="w-5 h-5 flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer active:scale-90"
                                    aria-label="Increase quantity"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>

                                {/* Remove item */}
                                <button
                                  onClick={() => onRemoveItem(item.figurine.id)}
                                  className="text-neutral-500 hover:text-[#f36494] transition-colors cursor-pointer"
                                  title="Remove item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Cost structures list */}
                        <div className="mt-auto border-t border-white/5 pt-6 font-mono text-xs flex flex-col gap-2.5">
                          <div className="flex justify-between text-neutral-400">
                            <span>SUBTOTAL SPECIFIED:</span>
                            <span className="text-white">${subtotal.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-neutral-400">
                            <span>VERIFICATION & TAX (8%):</span>
                            <span className="text-white">${tax.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-neutral-400">
                            <span>INSURED PRIORITY SHIPPING:</span>
                            <span className="text-white">
                              {shipping === 0 ? 'FREE OVER $150' : `$${shipping.toFixed(2)}`}
                            </span>
                          </div>
                          <div className="h-px bg-white/5 my-1" />
                          <div className="flex justify-between text-sm font-bold">
                            <span className="text-[#ffb1c5]">TOTAL ESTIMATED COST:</span>
                            <span className="text-white text-base font-display tracking-widest">
                              ${finalTotal.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {checkoutStep === 'checkout' && (
                  <motion.form
                    key="checkout-step"
                    onSubmit={handleCheckoutProc}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5 h-full"
                  >
                    <div className="bg-neutral-950/60 border border-white/5 p-4 rounded-xl font-mono text-center mb-2">
                      <span className="text-[10px] text-neutral-500 block uppercase mb-1">TOTAL BALANCE INBOUND</span>
                      <span className="text-2xl font-display text-white tracking-widest">
                        ${finalTotal.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-neutral-400 uppercase">
                        COLLECTOR'S FULL NAME (RECEIVER)
                      </label>
                      <input
                        id="shipping_name"
                        type="text"
                        required
                        placeholder="e.g., Katherine Valentine"
                        value={shippingName}
                        onChange={(e) => setShippingName(e.target.value)}
                        className="w-full bg-neutral-950 font-mono text-xs text-white border border-neutral-800 p-3 rounded focus:outline-none focus:border-[#f36494]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-neutral-400 uppercase">
                        PHYSICAL DELIVERY STREET ADDRESS
                      </label>
                      <textarea
                        id="shipping_address"
                        rows={2}
                        required
                        placeholder="100 Toy Plaza, Neon District, CA 90210"
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        className="w-full bg-neutral-950 font-mono text-xs text-white border border-neutral-800 p-3 rounded focus:outline-none focus:border-[#f36494] resize-none"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-neutral-400 uppercase flex justify-between items-center">
                        SOLANA / ETH WALLET KEY (OPTIONAL CERT)
                        <span className="text-[8px] text-[#ffb1c5]">EMITS GENUINE TOKEN</span>
                      </label>
                      <input
                        id="wallet_key"
                        type="text"
                        placeholder="0x93fc...88ab (Optional for blockchain integration)"
                        value={walletKey}
                        onChange={(e) => setWalletKey(e.target.value)}
                        className="w-full bg-neutral-950 font-mono text-xs text-white border border-neutral-800 p-3 rounded focus:outline-none focus:border-[#f36494]"
                      />
                    </div>

                    {/* Security credentials assurances */}
                    <div className="bg-neutral-950 border border-[#77dc7a]/20 p-4 rounded-lg flex gap-3 text-xs text-neutral-300">
                      <ShieldCheck className="w-6 h-6 text-[#77dc7a] shrink-0" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-[10px] text-[#77dc7a] font-bold uppercase">
                          SECURED TRANSACTION GUARANTEE
                        </span>
                        <p className="text-[11px] text-neutral-400 font-sans">
                          Payment processes are fully end-to-end encrypted. Toy runs are certified in mint-condition packaging.
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto flex gap-3 pt-4 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep('cart')}
                        className="flex-1 py-3 border border-white/10 hover:border-white/20 hover:bg-neutral-950 text-[11px] text-neutral-400 hover:text-white font-mono uppercase tracking-wider rounded transition-colors cursor-pointer"
                      >
                        BACK TO BAG
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 bg-[#77dc7a] text-[#00390c] font-display text-base tracking-widest uppercase rounded cursor-pointer transition-all active:scale-98 hover:brightness-105 bevel-button"
                      >
                        CONFIRM PROTOCOL
                      </button>
                    </div>
                  </motion.form>
                )}

                {checkoutStep === 'success' && (
                  <motion.div
                    key="success-step"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center py-10"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 animate-bounce">
                      <CheckCircle className="w-8 h-8" />
                    </div>

                    <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-widest mb-1">
                      ORDER SECURED // PACKAGING PENDING
                    </span>
                    <h4 className="font-display text-2xl text-white uppercase tracking-wider mb-2">
                      TRANSACTION SUCCESSFUL
                    </h4>
                    <p className="text-xs text-neutral-400 font-sans max-w-xs leading-relaxed mb-6">
                      Thank you for your order, <span className="text-white font-bold">{shippingName}</span>! Your collectible figurine is officially registered to your profile registry.
                    </p>

                    {/* Hologram Cert block */}
                    <div className="w-full bg-neutral-950 border border-white/10 p-5 rounded-xl text-left relative overflow-hidden font-mono text-xs">
                      {/* Technical visual scanlines */}
                      <div className="absolute top-0 right-0 p-3 text-[9px] text-neutral-500 bg-neutral-900 border-l border-b border-white/5 uppercase">
                        LEVEL 5 CERTIFICATE
                      </div>

                      <h5 className="text-[#f36494] font-display text-sm uppercase tracking-widest mb-3">
                        TOONHUB BLOCK RECEIPT
                      </h5>

                      <div className="flex flex-col gap-2 mt-1.5">
                        <div>
                          <span className="text-[9px] text-neutral-500 block uppercase">SECURE SIGNATURE</span>
                          <span className="text-white select-all text-[11px] font-bold">{authCertificateCode}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-neutral-500 block uppercase">DELIVERY ADDRESS REGISTERED</span>
                          <span className="text-neutral-300 text-[11.5px] truncate block">{shippingAddress}</span>
                        </div>
                        {walletKey && (
                          <div>
                            <span className="text-[9px] text-neutral-500 block uppercase">MINTER WALLET ADDRESS</span>
                            <span className="text-neutral-300 text-[10px] select-all truncate block">{walletKey}</span>
                          </div>
                        )}
                        <div>
                          <span className="text-[9px] text-neutral-500 block uppercase">MINT DATE SECURITY STATUS</span>
                          <span className="text-[#77dc7a] text-[10px] flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> VERIFIED GENUINE ETH-VINYL
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={resetCheckout}
                      className="mt-8 px-6 py-3 bg-[#f36494] text-white font-display text-base tracking-wider rounded uppercase cursor-pointer transition-all active:scale-95 bevel-button"
                    >
                      CLEAR & DISMISS WINDOW
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer trigger checkout container */}
            {checkoutStep === 'cart' && items.length > 0 && (
              <div className="p-6 border-t border-white/5 bg-neutral-950 flex flex-col gap-4">
                <button
                  id="checkout_flow_btn"
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full py-4 bg-[#f36494] hover:bg-[#fa75a2] text-white font-display text-lg tracking-widest uppercase rounded-lg transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer bevel-button flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-5 h-5" /> SECURE CHECKOUT FORWARD
                </button>
                <div className="flex items-center justify-center gap-2 text-neutral-500 font-mono text-[9px] uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4 text-[#77dc7a]" /> 256-BIT ENCRYTED SSL ENDPOINT
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
