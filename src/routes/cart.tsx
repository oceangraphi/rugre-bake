import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useCart, getProduct } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { AuthForm } from "@/components/AuthForm";
import { MIN_ORDER_TOTAL } from "@/lib/products";
import { formatCardNumber, formatExpiry, luhnOk, expiryOk, cvcOk, cardBrand } from "@/lib/card";
import { ApplePayIcon, GooglePayIcon } from "@/components/PaymentIcons";
import { FarmCaptcha } from "@/components/FarmCaptcha";
import { useLanguage } from "@/lib/language";
import { translations, productName } from "@/lib/translations";

const COLLECTION_POINTS = ["Torwa Road", "Mandara Park", "Kwashava", "Home Delivery"];

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Bhasikiti — Rugre Bakery" },
      { name: "description", content: "Ongorora odha yako uye ubhadhare." },
    ],
  }),
  component: CartPage,
});

function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}

function CartPage() {
  const { items, count, subtotal, setQty, remove, clear } = useCart();
  const { account, addOrder, updateProfile, saveCard } = useAuth();
  const { language } = useLanguage();
  const copy = translations[language].cart;
  const [placed, setPlaced] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const pendingOrder = useRef(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    collection: "Torwa Road",
    collectionTime: "",
    notes: "",
  });
  const [card, setCard] = useState({ name: "", number: "", expiry: "", cvc: "" });
  const [useSavedCard, setUseSavedCard] = useState(true);
  const [payMethod, setPayMethod] = useState<"card" | "applePay" | "googlePay">("card");
  const [walletSheet, setWalletSheet] = useState<"applePay" | "googlePay" | null>(null);
  const [walletProcessing, setWalletProcessing] = useState(false);

  // Auto-fill checkout from the signed-in account — only fills fields the
  // user hasn't already typed into.
  const prefilled = useRef(false);
  useEffect(() => {
    if (!account || prefilled.current) return;
    prefilled.current = true;
    setForm((prev) => ({
      ...prev,
      name: prev.name || account.name,
      email: prev.email || account.email,
      phone: prev.phone || account.phone || "",
    }));
    setCard((prev) => ({
      ...prev,
      name: prev.name || account.name,
      expiry: prev.expiry || account.card?.expiry || "",
    }));
  }, [account]);

  const deliveryFee = subtotal > 0 ? 3.0 : 0;
  const total = subtotal + deliveryFee;
  const belowMin = subtotal < MIN_ORDER_TOTAL;
  const savedCardUsable = useSavedCard && !!account?.card;
  const paymentLabel =
    payMethod === "applePay" ? "Apple Pay" : payMethod === "googlePay" ? "Google Pay" : "Card";

  const doCheckout = async (captchaToken: string) => {
    if (items.length === 0) return;
    const itemsList = items
      .map((item) => `${item.name} × ${item.qty} — ${formatPrice(item.priceValue * item.qty)}`)
      .join("\n");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "order",
          name: form.name,
          email: form.email,
          phone: form.phone,
          collection: form.collection,
          collectionTime: form.collectionTime,
          notes: form.notes,
          items: itemsList,
          total: formatPrice(total),
          payment: paymentLabel,
          captchaToken,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || copy.serverError);
      }
      // Record the order + contact details on the browser account, if signed in.
      if (account) {
        addOrder({
          id: `RG-${Date.now().toString(36).toUpperCase()}`,
          date: new Date().toISOString(),
          total,
          collection: form.collection,
          collectionTime: form.collectionTime,
          payment: paymentLabel,
          items: items.map((i) => ({ name: i.name, qty: i.qty, price: i.priceValue })),
        });
        updateProfile({
          name: form.name.trim() || account.name,
          phone: form.phone.trim() || account.phone,
        });
        // A card entered at checkout becomes the account's saved card.
        if (!savedCardUsable && payMethod === "card") {
          saveCard({
            brand: cardBrand(card.number),
            last4: card.number.replace(/\D/g, "").slice(-4),
            expiry: card.expiry,
          });
        }
      }
      setPlaced(true);
      clear();
      setForm({
        name: "",
        email: "",
        phone: "",
        collection: "Torwa Road",
        collectionTime: "",
        notes: "",
      });
      setCard({ name: "", number: "", expiry: "", cvc: "" });
      toast.success(copy.orderPlaced);
      setTimeout(() => setShowCaptcha(false), 800);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.somethingWrong);
      setShowCaptcha(false);
    }
  };

  const onCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || belowMin) return;
    setPayMethod("card");
    // Dev card validation — the card data is checked locally and never
    // sent to the server or charged. A saved account card needs no entry.
    if (
      !savedCardUsable &&
      (!card.name.trim() || !luhnOk(card.number) || !expiryOk(card.expiry) || !cvcOk(card.cvc))
    ) {
      toast.error(copy.cardError);
      return;
    }
    // Show captcha — order will auto-submit when solved
    setShowCaptcha(true);
  };

  // Dummy wallet pay — no real wallet or charge; confirming the fake sheet
  // runs the same order pipeline (captcha + email) as card checkout.
  const onWalletPay = (method: "applePay" | "googlePay") => {
    if (belowMin) return;
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.collectionTime.trim()
    ) {
      toast.error(copy.walletFillFirst);
      return;
    }
    setWalletSheet(method);
  };

  const confirmWalletPay = async () => {
    setWalletProcessing(true);
    await new Promise((r) => setTimeout(r, 900)); // simulated processing
    setWalletProcessing(false);
    setPayMethod(walletSheet ?? "card");
    setWalletSheet(null);
    setShowCaptcha(true);
  };

  if (placed) {
    return (
      <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
        <SiteHeader />
        <section className="px-6 py-24 md:py-40">
          <div className="max-w-[1400px] mx-auto text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
              {copy.placedLabel}
            </p>
            <h1 className="font-display font-black text-5xl md:text-8xl tracking-[-0.05em] leading-[0.85]">
              {copy.placedA}
              <br />
              <span className="italic font-light">{copy.placedB}</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-8 max-w-md mx-auto">{copy.placedBody}</p>
            <Link
              to="/"
              className="inline-flex items-center gap-3 mt-12 bg-foreground text-background px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
            >
              {copy.backToCounter}
            </Link>
          </div>
        </section>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HEADER */}
      <section className="px-6 pt-16 pb-12 md:pt-24 md:pb-16 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-3 py-1.5 mb-8">
            {copy.badge.replace("{n}", String(count)).replace("{s}", count === 1 ? "" : "s")}
          </span>
          <h1 className="font-display font-black text-[3.5rem] sm:text-[5rem] md:text-[7rem] leading-[0.82] tracking-[-0.06em]">
            {copy.headingA}
            <br />
            {copy.headingB}
          </h1>
        </div>
      </section>

      {items.length === 0 ? (
        <section className="px-6 py-24 md:py-32">
          <div className="max-w-[1400px] mx-auto text-center">
            <p className="font-display font-bold text-3xl mb-4">{copy.empty}</p>
            <p className="text-sm text-muted-foreground mb-10 max-w-sm mx-auto">{copy.emptyBody}</p>
            <Link
              to="/#products"
              className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
            >
              {copy.viewBake}
            </Link>
          </div>
        </section>
      ) : (
        <section className="px-6 py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
            {/* ITEMS */}
            <div className="lg:col-span-7 space-y-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground border-t border-foreground pt-6 mb-8">
                {copy.itemsLabel}
              </p>

              {items.map((item) => {
                const product = getProduct(item.name);
                const Icon = product?.icon;
                return (
                  <div
                    key={item.name}
                    className="border-t border-border py-6 flex items-center gap-6"
                  >
                    <div className="w-16 h-16 shrink-0 bg-muted flex items-center justify-center">
                      {Icon && (
                        <Icon strokeWidth={1.25} className="w-8 h-8 text-foreground" aria-hidden />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold text-xl tracking-tight truncate">
                        {product ? productName(language, product.id) : item.name}
                      </h3>
                      <p className="font-mono text-xs text-muted-foreground mt-1">
                        {formatPrice(item.priceValue)} {copy.each}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setQty(item.name, item.qty - 1)}
                        className="w-8 h-8 border border-foreground text-sm font-bold hover:bg-foreground hover:text-background transition-colors"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        −
                      </button>
                      <span className="font-mono text-sm w-8 text-center">{item.qty}</span>
                      <button
                        onClick={() => setQty(item.name, item.qty + 1)}
                        className="w-8 h-8 border border-foreground text-sm font-bold hover:bg-foreground hover:text-background transition-colors"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                    </div>
                    <div className="text-right w-24 shrink-0">
                      <p className="font-display font-bold text-lg">
                        {formatPrice(item.priceValue * item.qty)}
                      </p>
                      <button
                        onClick={() => remove(item.name)}
                        className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-colors mt-1"
                      >
                        {copy.remove}
                      </button>
                    </div>
                  </div>
                );
              })}

              <div className="border-t border-foreground pt-6 flex justify-between items-center">
                <button
                  onClick={clear}
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors"
                >
                  {copy.clearBasket}
                </button>
                <Link
                  to="/#products"
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors"
                >
                  {copy.addMore}
                </Link>
              </div>
            </div>

            {/* SUMMARY + CHECKOUT */}
            <div className="lg:col-span-5">
              <div className="border border-foreground p-8 md:p-10 space-y-8 sticky top-24">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                    {copy.checkoutLabel}
                  </p>
                  <h2 className="font-display font-black text-3xl tracking-tight">
                    {copy.checkoutHeading}
                  </h2>
                </div>

                {/* Totals */}
                <div className="space-y-3 font-mono text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{copy.subtotal}</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{copy.deliveryLabel}</span>
                    <span>{formatPrice(deliveryFee)}</span>
                  </div>
                  <div className="flex justify-between border-t border-foreground pt-3 text-base">
                    <span className="font-bold">{copy.total}</span>
                    <span className="font-bold">{formatPrice(total)}</span>
                  </div>
                  {belowMin && (
                    <p className="text-[10px] text-muted-foreground">
                      {copy.minAway
                        .replace("{x}", formatPrice(MIN_ORDER_TOTAL - subtotal))
                        .replace("{y}", formatPrice(MIN_ORDER_TOTAL))}
                    </p>
                  )}
                </div>

                {/* Minimum order, then account required before checkout */}
                {belowMin ? (
                  <div className="space-y-5 border-t border-border pt-6">
                    <p className="text-sm text-muted-foreground">
                      {copy.minNote
                        .replace("{x}", formatPrice(MIN_ORDER_TOTAL))
                        .replace("{y}", formatPrice(MIN_ORDER_TOTAL - subtotal))}
                    </p>
                    <Link
                      to="/order"
                      className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                    >
                      {copy.addMoreItems}
                    </Link>
                  </div>
                ) : !account ? (
                  <div className="space-y-5 border-t border-border pt-6">
                    <p className="text-sm text-muted-foreground">{copy.signInPrompt}</p>
                    <AuthForm />
                  </div>
                ) : (
                  /* Form */
                  <form onSubmit={onCheckout} className="space-y-6" noValidate>
                    <div>
                      <label
                        htmlFor="name"
                        className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                      >
                        {copy.fullName}
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                      >
                        {copy.email}
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                      >
                        {copy.phone}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="collection"
                        className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                      >
                        {copy.collection}
                      </label>
                      <select
                        id="collection"
                        value={form.collection}
                        onChange={(e) => setForm({ ...form, collection: e.target.value })}
                        className="w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2"
                      >
                        {COLLECTION_POINTS.map((p, i) => (
                          <option key={p} value={p}>
                            {copy.collectionOptions[i] ?? p}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="collectionTime"
                        className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                      >
                        {copy.collectionTime}
                      </label>
                      <input
                        id="collectionTime"
                        type="time"
                        required
                        value={form.collectionTime}
                        onChange={(e) => setForm({ ...form, collectionTime: e.target.value })}
                        className="w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="notes"
                        className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                      >
                        {copy.notes}
                      </label>
                      <textarea
                        id="notes"
                        rows={2}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className="w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2 resize-none"
                      />
                    </div>

                    {/* Payment — dev only, card data never leaves the browser */}
                    <div className="border-t border-border pt-6 space-y-5">
                      <div className="flex justify-between items-center">
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                          {copy.payment}
                        </p>
                        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                          {copy.devCharge}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => onWalletPay("applePay")}
                          className="flex items-center justify-center gap-2 bg-foreground text-background px-4 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                        >
                          <ApplePayIcon className="w-8 h-5" />
                          {copy.walletPay}
                        </button>
                        <button
                          type="button"
                          onClick={() => onWalletPay("googlePay")}
                          className="flex items-center justify-center gap-2 bg-foreground text-background px-4 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                        >
                          <GooglePayIcon className="w-8 h-5" />
                          {copy.walletPay}
                        </button>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                        <span className="flex-1 border-t border-border" />
                        {copy.orCard}
                        <span className="flex-1 border-t border-border" />
                      </div>

                      {account?.card && useSavedCard ? (
                        <div className="space-y-3">
                          <div className="flex justify-between items-center border border-foreground px-4 py-3 font-mono text-sm">
                            <span>
                              {account.card.brand} ···· {account.card.last4}
                            </span>
                            <span className="text-muted-foreground">{account.card.expiry}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setUseSavedCard(false)}
                            className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {copy.differentCard}
                          </button>
                        </div>
                      ) : (
                        <>
                          {account?.card && (
                            <button
                              type="button"
                              onClick={() => setUseSavedCard(true)}
                              className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors"
                            >
                              {copy.useSavedCard
                                .replace("{b}", account.card.brand)
                                .replace("{l}", account.card.last4)}
                            </button>
                          )}
                          <div>
                            <label
                              htmlFor="cardName"
                              className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                            >
                              {copy.nameOnCard}
                            </label>
                            <input
                              id="cardName"
                              type="text"
                              required
                              autoComplete="cc-name"
                              value={card.name}
                              onChange={(e) => setCard({ ...card, name: e.target.value })}
                              className="w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="cardNumber"
                              className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                            >
                              {copy.cardNumber}
                            </label>
                            <input
                              id="cardNumber"
                              type="text"
                              required
                              inputMode="numeric"
                              autoComplete="cc-number"
                              placeholder="4242 4242 4242 4242"
                              value={card.number}
                              onChange={(e) =>
                                setCard({ ...card, number: formatCardNumber(e.target.value) })
                              }
                              className="w-full bg-transparent border-b border-foreground py-3 text-base font-mono focus:outline-none focus:border-b-2"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="cardExpiry"
                                className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                              >
                                {copy.expiry}
                              </label>
                              <input
                                id="cardExpiry"
                                type="text"
                                required
                                inputMode="numeric"
                                autoComplete="cc-exp"
                                placeholder="MM/YY"
                                value={card.expiry}
                                onChange={(e) =>
                                  setCard({ ...card, expiry: formatExpiry(e.target.value) })
                                }
                                className="w-full bg-transparent border-b border-foreground py-3 text-base font-mono focus:outline-none focus:border-b-2"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="cardCvc"
                                className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                              >
                                {copy.cvc}
                              </label>
                              <input
                                id="cardCvc"
                                type="text"
                                required
                                inputMode="numeric"
                                autoComplete="cc-csc"
                                placeholder="123"
                                maxLength={4}
                                value={card.cvc}
                                onChange={(e) =>
                                  setCard({ ...card, cvc: e.target.value.replace(/\D/g, "") })
                                }
                                className="w-full bg-transparent border-b border-foreground py-3 text-base font-mono focus:outline-none focus:border-b-2"
                              />
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    <FarmCaptcha active={showCaptcha} onVerified={doCheckout} />

                    <button
                      type="submit"
                      disabled={showCaptcha}
                      className="w-full bg-foreground text-background px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors disabled:opacity-50"
                    >
                      {copy.placeOrder.replace("{t}", formatPrice(total))}
                    </button>
                    <div className="flex items-center justify-center gap-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        {copy.emailNote}
                      </p>
                      <ApplePayIcon className="w-5 h-5 text-foreground" />
                      <GooglePayIcon className="w-5 h-5 text-foreground" />
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Dummy wallet sheet — dev only, nothing is charged */}
      {walletSheet && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-foreground/50 backdrop-blur-sm">
          <div className="bg-background border border-foreground w-full sm:max-w-sm p-6 space-y-5">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Rugre Bakery
              </p>
              {walletSheet === "applePay" ? (
                <ApplePayIcon className="w-8 h-5" />
              ) : (
                <GooglePayIcon className="w-8 h-5" />
              )}
            </div>
            <div className="flex justify-between font-mono text-sm border-t border-border pt-4">
              <span className="text-muted-foreground uppercase tracking-wider">{copy.total}</span>
              <span>{formatPrice(total)}</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
              {copy.simulated.replace(
                "{w}",
                walletSheet === "applePay" ? "Apple Pay" : "Google Pay",
              )}
            </p>
            <button
              type="button"
              onClick={confirmWalletPay}
              disabled={walletProcessing}
              className="w-full bg-foreground text-background px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors disabled:opacity-50"
            >
              {walletProcessing ? copy.processing : `${copy.walletPay} ${formatPrice(total)}`}
            </button>
            <button
              type="button"
              onClick={() => setWalletSheet(null)}
              className="w-full font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors"
            >
              {copy.cancel}
            </button>
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
