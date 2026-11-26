import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AuthForm, authInputClass, authLabelClass } from "@/components/AuthForm";
import { useAuth } from "@/lib/auth";
import { formatCardNumber, formatExpiry, luhnOk, expiryOk, cardBrand } from "@/lib/card";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Account — Rugre Bakery" },
      { name: "description", content: "Sign in to your Rugre account." },
    ],
  }),
  component: AccountPage,
});

const inputClass = authInputClass;
const labelClass = authLabelClass;
const sectionHeadClass = "font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground";
const textBtnClass =
  "font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors";

function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}

function AccountPage() {
  const { account, signOut, updateProfile, saveCard, removeCard, deleteAccount } = useAuth();

  // signed-in section state — one editable panel at a time
  const [editing, setEditing] = useState<"profile" | "address" | "card" | null>(null);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editAddress, setEditAddress] = useState({ line: "", city: "", postcode: "" });
  const [cardForm, setCardForm] = useState({ number: "", expiry: "" });
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const fmtDate = (d: Date) =>
    d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HEADER */}
      <section className="px-6 pt-16 pb-12 md:pt-24 md:pb-16 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-3 py-1.5 mb-8">
            Account
          </span>
          <h1 className="font-display font-black text-[3.5rem] sm:text-[5rem] md:text-[7rem] leading-[0.82] tracking-[-0.06em]">
            YOUR
            <br />
            <span className="italic font-light">counter.</span>
          </h1>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="max-w-xl mx-auto">
          {account ? (
            <div className="space-y-8">
              {/* Profile */}
              <div className="border border-foreground p-8 space-y-5">
                <div className="flex justify-between items-center">
                  <p className={sectionHeadClass}>Profile</p>
                  {editing !== "profile" && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditName(account.name);
                        setEditPhone(account.phone ?? "");
                        setEditing("profile");
                      }}
                      className={textBtnClass}
                    >
                      Edit
                    </button>
                  )}
                </div>
                {editing === "profile" ? (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="editName" className={labelClass}>
                        Full Name
                      </label>
                      <input
                        id="editName"
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="editPhone" className={labelClass}>
                        Phone
                      </label>
                      <input
                        id="editPhone"
                        type="tel"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          updateProfile({
                            name: editName.trim() || account.name,
                            phone: editPhone.trim() || undefined,
                          });
                          setEditing(null);
                          toast.success("Profile saved.");
                        }}
                        className="bg-foreground text-background px-5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(null)}
                        className={textBtnClass}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="font-display font-bold text-xl tracking-tight">{account.name}</p>
                    <p className="font-mono text-xs text-muted-foreground mt-1">{account.email}</p>
                    {account.phone && (
                      <p className="font-mono text-xs text-muted-foreground mt-1">
                        {account.phone}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Address */}
              <div className="border border-foreground p-8 space-y-5">
                <div className="flex justify-between items-center">
                  <p className={sectionHeadClass}>Delivery Address</p>
                  {editing !== "address" && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditAddress(account.address ?? { line: "", city: "", postcode: "" });
                        setEditing("address");
                      }}
                      className={textBtnClass}
                    >
                      Edit
                    </button>
                  )}
                </div>
                {editing === "address" ? (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="editAddress" className={labelClass}>
                        Address
                      </label>
                      <input
                        id="editAddress"
                        type="text"
                        value={editAddress.line}
                        onChange={(e) => setEditAddress({ ...editAddress, line: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="editCity" className={labelClass}>
                          City
                        </label>
                        <input
                          id="editCity"
                          type="text"
                          value={editAddress.city}
                          onChange={(e) => setEditAddress({ ...editAddress, city: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="editPostcode" className={labelClass}>
                          Postcode
                        </label>
                        <input
                          id="editPostcode"
                          type="text"
                          value={editAddress.postcode}
                          onChange={(e) =>
                            setEditAddress({ ...editAddress, postcode: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          updateProfile({ address: editAddress });
                          setEditing(null);
                          toast.success("Address saved.");
                        }}
                        className="bg-foreground text-background px-5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(null)}
                        className={textBtnClass}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : account.address ? (
                  <div className="text-sm space-y-1">
                    <p>{account.address.line}</p>
                    <p className="text-muted-foreground">
                      {account.address.city} · {account.address.postcode}
                    </p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No address saved — used for home delivery orders.
                  </p>
                )}
              </div>

              {/* Card — last4/brand/expiry only, never the full number */}
              <div className="border border-foreground p-8 space-y-5">
                <div className="flex justify-between items-center">
                  <p className={sectionHeadClass}>Saved Card</p>
                  {editing !== "card" && (
                    <button
                      type="button"
                      onClick={() => {
                        setCardForm({ number: "", expiry: "" });
                        setEditing("card");
                      }}
                      className={textBtnClass}
                    >
                      {account.card ? "Update card" : "Add card"}
                    </button>
                  )}
                </div>
                {editing === "card" ? (
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="acctCardNumber" className={labelClass}>
                        Card Number
                      </label>
                      <input
                        id="acctCardNumber"
                        type="text"
                        inputMode="numeric"
                        placeholder="4242 4242 4242 4242"
                        value={cardForm.number}
                        onChange={(e) =>
                          setCardForm({ ...cardForm, number: formatCardNumber(e.target.value) })
                        }
                        className={`${inputClass} font-mono`}
                      />
                    </div>
                    <div>
                      <label htmlFor="acctCardExpiry" className={labelClass}>
                        Expiry
                      </label>
                      <input
                        id="acctCardExpiry"
                        type="text"
                        inputMode="numeric"
                        placeholder="MM/YY"
                        value={cardForm.expiry}
                        onChange={(e) =>
                          setCardForm({ ...cardForm, expiry: formatExpiry(e.target.value) })
                        }
                        className={`${inputClass} font-mono`}
                      />
                    </div>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          if (!luhnOk(cardForm.number) || !expiryOk(cardForm.expiry)) {
                            toast.error("Check the card details — number or expiry looks off.");
                            return;
                          }
                          saveCard({
                            brand: cardBrand(cardForm.number),
                            last4: cardForm.number.replace(/\D/g, "").slice(-4),
                            expiry: cardForm.expiry,
                          });
                          setEditing(null);
                          toast.success("Card saved.");
                        }}
                        className="bg-foreground text-background px-5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(null)}
                        className={textBtnClass}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : account.card ? (
                  <div className="flex justify-between items-center">
                    <p className="font-mono text-sm">
                      {account.card.brand} ···· {account.card.last4}
                      <span className="text-muted-foreground ml-3">
                        expires {account.card.expiry}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        removeCard();
                        toast.success("Card removed.");
                      }}
                      className={textBtnClass}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No card saved.</p>
                )}
              </div>

              {/* Orders — production only fetches the last 3 */}
              <div className="border border-foreground p-8 space-y-5">
                <p className={sectionHeadClass}>Recent Orders</p>
                {account.orders.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No orders yet.</p>
                ) : (
                  <ul className="divide-y divide-border">
                    {account.orders.slice(0, 3).map((o) => (
                      <li key={o.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                        <div className="flex justify-between items-baseline font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                          <span>
                            {o.id} · {fmtDate(new Date(o.date))}
                          </span>
                          <span>{o.items.reduce((s, i) => s + i.qty, 0)} items</span>
                        </div>
                        {(o.collection || o.payment) && (
                          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                            {[o.collection, o.collectionTime, o.payment]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                        <ul className="text-sm space-y-1">
                          {o.items.map((i) => (
                            <li key={`${o.id}-${i.name}`} className="flex justify-between">
                              <span>
                                {i.name}
                                <span className="text-muted-foreground"> × {i.qty}</span>
                              </span>
                              <span>{formatPrice(i.price * i.qty)}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex justify-between text-sm font-semibold">
                          <span className="uppercase tracking-wider">Total</span>
                          <span>{formatPrice(o.total)}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Session + danger zone */}
              <div className="border border-foreground p-8 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    toast.success("Signed out.");
                  }}
                  className="w-full border border-foreground px-6 py-3 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground hover:text-background transition-colors"
                >
                  Sign Out
                </button>
                {confirmingDelete ? (
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Delete your account and all its data from this browser?
                    </p>
                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          deleteAccount();
                          toast.success("Account deleted.");
                        }}
                        className="bg-destructive text-background px-5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] hover:opacity-90 transition-opacity"
                      >
                        Delete Account
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmingDelete(false)}
                        className={textBtnClass}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingDelete(true)}
                    className="w-full font-mono text-[10px] uppercase tracking-[0.22em] text-destructive hover:opacity-80 transition-opacity"
                  >
                    Delete Account
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="border border-foreground p-8 md:p-10">
              <AuthForm />
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
