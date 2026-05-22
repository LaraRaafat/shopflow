"use client";
import { useState } from "react";

const TIER_COLORS: Record<string, string> = {
  SILVER: "#A0A0A0",
  GOLD: "#FFD700",
  PREMIUM: "#CF1F27",
};

const TIER_ICONS: Record<string, string> = {
  SILVER: "🥈", GOLD: "🥇", PREMIUM: "👑",
};

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  PENDING:    { bg: "rgba(255,180,0,0.12)",   color: "#FFB800" },
  CONFIRMED:  { bg: "rgba(0,180,255,0.12)",   color: "#00B4FF" },
  PROCESSING: { bg: "rgba(130,80,255,0.12)",  color: "#8250FF" },
  SHIPPED:    { bg: "rgba(0,200,120,0.12)",   color: "#00C878" },
  DELIVERED:  { bg: "rgba(0,200,120,0.15)",   color: "#00C878" },
  CANCELLED:  { bg: "rgba(207,31,39,0.12)",   color: "#CF1F27" },
};

const mockTraders = [
  { id: "1", fullName: "أحمد محمود",   businessName: "محل سنتر",      city: "القاهرة",      tier: "SILVER",  status: "PENDING",   date: "2024-01-15" },
  { id: "2", fullName: "محمد علي",     businessName: "علي للجملة",     city: "الإسكندرية",   tier: "SILVER",  status: "PENDING",   date: "2024-01-14" },
  { id: "3", fullName: "سارة حسن",     businessName: "بوتيك سارة",     city: "الجيزة",       tier: "GOLD",    status: "APPROVED",  date: "2024-01-13" },
  { id: "4", fullName: "كريم يوسف",    businessName: "يوسف ترادينج",   city: "الإسكندرية",   tier: "PREMIUM", status: "APPROVED",  date: "2024-01-10" },
];

const mockOrders = [
  { id: "o1", orderNumber: "AMN-2024-100011", trader: "محل أحمد",  total: 12400, status: "PENDING",    isAvailable: true,  shipping: "شحن سريع",  date: "2024-01-16" },
  { id: "o2", orderNumber: "AMN-2024-100012", trader: "علي للجملة", total: 8200,  status: "CONFIRMED",  isAvailable: true,  shipping: "شحن عادي",  date: "2024-01-15" },
  { id: "o3", orderNumber: "AMN-2024-100013", trader: "بوتيك سارة", total: 23000, status: "SHIPPED",    isAvailable: false, shipping: "Aramex",    date: "2024-01-14" },
  { id: "o4", orderNumber: "AMN-2024-100014", trader: "يوسف ترادينج",total: 6500,  status: "DELIVERED",  isAvailable: true,  shipping: "استلام",    date: "2024-01-13" },
];

const initShipping = [
  { id: "s1", name: "Standard Delivery", nameAr: "شحن عادي",          priceEGP: 50,  estimatedDays: "5-7 أيام",    isActive: true  },
  { id: "s2", name: "Express Delivery",  nameAr: "شحن سريع",          priceEGP: 120, estimatedDays: "2-3 أيام",    isActive: true  },
  { id: "s3", name: "Same Day Cairo",    nameAr: "توصيل يوم نفسه",    priceEGP: 200, estimatedDays: "نفس اليوم",   isActive: true  },
  { id: "s4", name: "Warehouse Pickup",  nameAr: "استلام من المخزن",   priceEGP: 0,   estimatedDays: "فوري",         isActive: true  },
];

const adminStats = [
  { icon: "👥", label: "Total Traders",    value: "512", sub: "+12 this month"    },
  { icon: "🛒", label: "Orders Today",     value: "87",  sub: "+23% vs yesterday" },
  { icon: "💰", label: "Monthly Revenue",  value: "1.2M EGP", sub: "+18% vs last month" },
  { icon: "📦", label: "Products",         value: "2,841", sub: "48 brands"        },
  { icon: "⏳", label: "Pending",          value: "14",  sub: "Need review"       },
  { icon: "👑", label: "Premium Traders",  value: "63",  sub: "Gold & Premium"    },
];

type Tab = "overview" | "orders" | "traders" | "shipping";

export default function AdminHome() {
  const [tab, setTab] = useState<Tab>("overview");
  const [traders, setTraders] = useState(mockTraders);
  const [orders, setOrders]   = useState(mockOrders);
  const [shipping, setShipping] = useState(initShipping);

  // Add-order modal state
  const [showAddOrder, setShowAddOrder] = useState(false);
  const [newOrder, setNewOrder] = useState({ trader: "", product: "", cartons: 1, shipping: "", notes: "" });

  // Add-shipping modal state
  const [showAddShipping, setShowAddShipping] = useState(false);
  const [newShipping, setNewShipping] = useState({ name: "", nameAr: "", price: "", days: "" });

  const approveTrader  = (id: string) => setTraders(t => t.map(x => x.id === id ? { ...x, status: "APPROVED"  } : x));
  const rejectTrader   = (id: string) => setTraders(t => t.map(x => x.id === id ? { ...x, status: "REJECTED"  } : x));
  const upgradeTier    = (id: string, tier: string) => setTraders(t => t.map(x => x.id === id ? { ...x, tier } : x));

  const toggleOrderAvailability = (id: string) =>
    setOrders(o => o.map(x => x.id === id ? { ...x, isAvailable: !x.isAvailable } : x));
  const updateOrderStatus = (id: string, status: string) =>
    setOrders(o => o.map(x => x.id === id ? { ...x, status } : x));

  const toggleShipping = (id: string) =>
    setShipping(s => s.map(x => x.id === id ? { ...x, isActive: !x.isActive } : x));
  const deleteShipping = (id: string) => setShipping(s => s.filter(x => x.id !== id));

  const submitAddShipping = () => {
    if (!newShipping.name || !newShipping.nameAr || !newShipping.price || !newShipping.days) return;
    setShipping(s => [...s, {
      id: `s${Date.now()}`,
      name: newShipping.name, nameAr: newShipping.nameAr,
      priceEGP: Number(newShipping.price), estimatedDays: newShipping.days,
      isActive: true,
    }]);
    setNewShipping({ name: "", nameAr: "", price: "", days: "" });
    setShowAddShipping(false);
  };

  const submitAddOrder = () => {
    if (!newOrder.trader || !newOrder.product) return;
    setOrders(o => [...o, {
      id: `o${Date.now()}`,
      orderNumber: `AMN-2024-${100020 + o.length}`,
      trader: newOrder.trader,
      total: 5000,
      status: "CONFIRMED",
      isAvailable: true,
      shipping: newOrder.shipping || "شحن عادي",
      date: new Date().toISOString().split("T")[0],
    }]);
    setNewOrder({ trader: "", product: "", cartons: 1, shipping: "", notes: "" });
    setShowAddOrder(false);
  };

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "overview",  label: "Overview",  icon: "📊" },
    { key: "orders",    label: "Orders",    icon: "🛒" },
    { key: "traders",   label: "Traders",   icon: "👥" },
    { key: "shipping",  label: "Shipping",  icon: "🚚" },
  ];

  return (
    <div style={{ maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          <span className="badge badge-red">ADMIN PANEL</span>
        </div>
        <h1 className="font-display" style={{ fontSize: 38, color: "white" }}>
          AMOON <span style={{ color: "var(--amoon-red)" }}>Control</span>
        </h1>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 28, background: "var(--amoon-card)", padding: 4, borderRadius: 10, width: "fit-content", border: "1px solid var(--amoon-border)" }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            display: "flex", alignItems: "center", gap: 7,
            padding: "8px 20px", borderRadius: 7,
            background: tab === t.key ? "var(--amoon-red)" : "transparent",
            color: tab === t.key ? "white" : "var(--amoon-muted)",
            border: "none", cursor: "pointer",
            fontFamily: "inherit", fontWeight: 700, fontSize: 13,
            transition: "all 0.2s",
          }}>
            <span>{t.icon}</span>{t.label}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW ───────────────────────────────────────────────────────────── */}
      {tab === "overview" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 32 }}>
            {adminStats.map((s, i) => (
              <div key={i} style={{ background: "var(--amoon-card)", border: "1px solid var(--amoon-border)", borderRadius: 12, padding: "22px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <span style={{ fontSize: 26 }}>{s.icon}</span>
                  <span style={{ fontSize: 11, color: "var(--amoon-red)", fontWeight: 700 }}>{s.sub}</span>
                </div>
                <div style={{ fontSize: 26, fontWeight: 800, marginBottom: 3 }}>{s.value}</div>
                <div style={{ fontSize: 13, color: "var(--amoon-muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Quick pending traders */}
          <div style={{ background: "var(--amoon-card)", border: "1px solid var(--amoon-border)", borderRadius: 12, padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 16 }}>⏳ Pending Registrations</h3>
            {traders.filter(t => t.status === "PENDING").map(tr => (
              <div key={tr.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", background: "rgba(255,255,255,0.03)", borderRadius: 8, marginBottom: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{tr.fullName}</div>
                  <div style={{ fontSize: 12, color: "var(--amoon-muted)" }}>{tr.businessName} • {tr.city}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => approveTrader(tr.id)} style={{ background: "rgba(0,200,100,0.15)", border: "1px solid rgba(0,200,100,0.3)", color: "#00c864", borderRadius: 6, padding: "5px 12px", fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>Approve ✓</button>
                  <button onClick={() => rejectTrader(tr.id)} style={{ background: "rgba(207,31,39,0.1)", border: "1px solid rgba(207,31,39,0.2)", color: "var(--amoon-red)", borderRadius: 6, padding: "5px 12px", fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>Reject ✕</button>
                </div>
              </div>
            ))}
            {traders.filter(t => t.status === "PENDING").length === 0 && (
              <p style={{ color: "var(--amoon-muted)", fontSize: 13 }}>✅ No pending requests</p>
            )}
          </div>
        </>
      )}

      {/* ── ORDERS ─────────────────────────────────────────────────────────────── */}
      {tab === "orders" && (
        <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
            <button onClick={() => setShowAddOrder(true)} className="btn-red" style={{ width: "auto", padding: "10px 20px", fontSize: 13 }}>
              + Add Order
            </button>
          </div>

          <div style={{ background: "var(--amoon-card)", border: "1px solid var(--amoon-border)", borderRadius: 12, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--amoon-border)" }}>
                  {["Order #", "Trader", "Total", "Shipping", "Status", "Available", "Actions"].map(h => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: "var(--amoon-muted)", fontWeight: 700, fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((o, i) => {
                  const sc = STATUS_COLORS[o.status] ?? STATUS_COLORS.PENDING;
                  return (
                    <tr key={o.id} style={{ borderBottom: i < orders.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                      <td style={{ padding: "12px 16px" }}>
                        <span className="font-mono-custom" style={{ fontSize: 11, color: "var(--amoon-red)" }}>{o.orderNumber}</span>
                      </td>
                      <td style={{ padding: "12px 16px", fontWeight: 600 }}>{o.trader}</td>
                      <td style={{ padding: "12px 16px" }}><span className="price-tag" style={{ fontSize: 18 }}>{o.total.toLocaleString()} EGP</span></td>
                      <td style={{ padding: "12px 16px", color: "var(--amoon-muted)", fontSize: 12 }}>{o.shipping}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)} style={{
                          background: sc.bg, color: sc.color, border: `1px solid ${sc.color}55`,
                          borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 700,
                          fontFamily: "inherit", cursor: "pointer", outline: "none",
                        }}>
                          {["PENDING","CONFIRMED","PROCESSING","SHIPPED","DELIVERED","CANCELLED"].map(s => (
                            <option key={s} value={s} style={{ background: "var(--amoon-card)", color: "var(--amoon-text)" }}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <button onClick={() => toggleOrderAvailability(o.id)} style={{
                          background: o.isAvailable ? "rgba(0,200,100,0.1)" : "rgba(207,31,39,0.1)",
                          border: `1px solid ${o.isAvailable ? "rgba(0,200,100,0.3)" : "rgba(207,31,39,0.3)"}`,
                          color: o.isAvailable ? "#00c864" : "var(--amoon-red)",
                          borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 700,
                          fontFamily: "inherit", cursor: "pointer",
                        }}>
                          {o.isAvailable ? "✅ Available" : "🔒 Hidden"}
                        </button>
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <button style={{ background: "var(--amoon-border)", border: "none", color: "var(--amoon-muted)", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>
                          View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ── TRADERS ────────────────────────────────────────────────────────────── */}
      {tab === "traders" && (
        <div style={{ background: "var(--amoon-card)", border: "1px solid var(--amoon-border)", borderRadius: 12, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--amoon-border)" }}>
                {["Trader", "City", "Tier", "Status", "Registered", "Actions"].map(h => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: "var(--amoon-muted)", fontWeight: 700, fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {traders.map((tr, i) => (
                <tr key={tr.id} style={{ borderBottom: i < traders.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ fontWeight: 700 }}>{tr.fullName}</div>
                    <div style={{ fontSize: 11, color: "var(--amoon-muted)" }}>{tr.businessName}</div>
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--amoon-muted)", fontSize: 12 }}>{tr.city}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <select value={tr.tier} onChange={e => upgradeTier(tr.id, e.target.value)} style={{
                      background: `${TIER_COLORS[tr.tier]}22`,
                      color: TIER_COLORS[tr.tier],
                      border: `1px solid ${TIER_COLORS[tr.tier]}55`,
                      borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 700,
                      fontFamily: "inherit", cursor: "pointer", outline: "none",
                    }}>
                      {["SILVER","GOLD","PREMIUM"].map(t => (
                        <option key={t} value={t} style={{ background: "var(--amoon-card)", color: "var(--amoon-text)" }}>
                          {TIER_ICONS[t]} {t}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <span style={{
                      background: tr.status === "APPROVED" ? "rgba(0,200,100,0.1)" : tr.status === "PENDING" ? "rgba(255,180,0,0.1)" : "rgba(207,31,39,0.1)",
                      color: tr.status === "APPROVED" ? "#00c864" : tr.status === "PENDING" ? "#FFB800" : "var(--amoon-red)",
                      border: "1px solid currentColor",
                      borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700,
                    }}>{tr.status}</span>
                  </td>
                  <td style={{ padding: "12px 16px", color: "var(--amoon-muted)", fontSize: 12 }}>{tr.date}</td>
                  <td style={{ padding: "12px 16px" }}>
                    {tr.status === "PENDING" && (
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => approveTrader(tr.id)} style={{ background: "rgba(0,200,100,0.15)", border: "1px solid rgba(0,200,100,0.3)", color: "#00c864", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>✓</button>
                        <button onClick={() => rejectTrader(tr.id)} style={{ background: "rgba(207,31,39,0.1)", border: "1px solid rgba(207,31,39,0.2)", color: "var(--amoon-red)", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>✕</button>
                      </div>
                    )}
                    {tr.status !== "PENDING" && (
                      <span style={{ fontSize: 11, color: "var(--amoon-muted)" }}>—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── SHIPPING ───────────────────────────────────────────────────────────── */}
      {tab === "shipping" && (
        <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
            <button onClick={() => setShowAddShipping(true)} className="btn-red" style={{ width: "auto", padding: "10px 20px", fontSize: 13 }}>
              + Add Shipping Method
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
            {shipping.map(m => (
              <div key={m.id} className="card-hover" style={{ background: "var(--amoon-card)", borderRadius: 12, padding: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{m.name}</div>
                    <div style={{ fontSize: 13, color: "var(--amoon-muted)" }}>{m.nameAr}</div>
                  </div>
                  <span style={{
                    background: m.isActive ? "rgba(0,200,100,0.1)" : "rgba(207,31,39,0.1)",
                    color: m.isActive ? "#00c864" : "var(--amoon-red)",
                    border: "1px solid currentColor",
                    borderRadius: 6, padding: "3px 10px", fontSize: 11, fontWeight: 700,
                  }}>{m.isActive ? "Active" : "Inactive"}</span>
                </div>
                <div style={{ display: "flex", gap: 20, marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--amoon-muted)", marginBottom: 2 }}>Price</div>
                    <span className="price-tag" style={{ fontSize: 22 }}>{m.priceEGP === 0 ? "Free" : `${m.priceEGP} EGP`}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "var(--amoon-muted)", marginBottom: 2 }}>Est. Delivery</div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{m.estimatedDays}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => toggleShipping(m.id)} style={{
                    flex: 1, background: "transparent",
                    border: "1px solid var(--amoon-border)",
                    color: "var(--amoon-text)", borderRadius: 7, padding: "7px 0",
                    fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 700,
                    transition: "all 0.2s",
                  }}>
                    {m.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button onClick={() => deleteShipping(m.id)} style={{
                    background: "rgba(207,31,39,0.1)", border: "1px solid rgba(207,31,39,0.2)",
                    color: "var(--amoon-red)", borderRadius: 7, padding: "7px 14px",
                    fontSize: 12, cursor: "pointer", fontFamily: "inherit", fontWeight: 700,
                  }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── ADD SHIPPING MODAL ──────────────────────────────────────────────────── */}
      {showAddShipping && (
        <div className="modal-backdrop" onClick={() => setShowAddShipping(false)} style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "var(--amoon-card)", border: "1px solid var(--amoon-border)", borderRadius: 16, padding: 36, width: "100%", maxWidth: 420 }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 22 }}>🚚 Add Shipping Method</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "English Name", key: "name", placeholder: "Express Delivery" },
                { label: "Arabic Name", key: "nameAr", placeholder: "شحن سريع" },
                { label: "Price (EGP) — 0 for free", key: "price", placeholder: "120" },
                { label: "Estimated Days", key: "days", placeholder: "2-3 أيام" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 12, color: "var(--amoon-muted)", fontWeight: 600, display: "block", marginBottom: 5 }}>{f.label}</label>
                  <input
                    className="amoon-input"
                    placeholder={f.placeholder}
                    value={(newShipping as any)[f.key]}
                    onChange={e => setNewShipping(s => ({ ...s, [f.key]: e.target.value }))}
                  />
                </div>
              ))}
              <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                <button onClick={submitAddShipping} className="btn-red" style={{ flex: 1, padding: "11px" }}>Save Method</button>
                <button onClick={() => setShowAddShipping(false)} style={{ flex: 1, background: "transparent", border: "1px solid var(--amoon-border)", color: "var(--amoon-text)", borderRadius: 6, padding: "11px", cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── ADD ORDER MODAL ─────────────────────────────────────────────────────── */}
      {showAddOrder && (
        <div className="modal-backdrop" onClick={() => setShowAddOrder(false)} style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "var(--amoon-card)", border: "1px solid var(--amoon-border)", borderRadius: 16, padding: 36, width: "100%", maxWidth: 440 }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 22 }}>🛒 Add Order (Admin)</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "Trader", key: "trader", placeholder: "Trader name or ID" },
                { label: "Product", key: "product", placeholder: "Product name or SKU" },
                { label: "Cartons Qty", key: "cartons", placeholder: "1" },
                { label: "Shipping Method", key: "shipping", placeholder: "Express Delivery" },
                { label: "Admin Notes (optional)", key: "notes", placeholder: "Internal notes..." },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 12, color: "var(--amoon-muted)", fontWeight: 600, display: "block", marginBottom: 5 }}>{f.label}</label>
                  <input
                    className="amoon-input"
                    placeholder={f.placeholder}
                    value={(newOrder as any)[f.key]}
                    onChange={e => setNewOrder(s => ({ ...s, [f.key]: e.target.value }))}
                  />
                </div>
              ))}
              <div style={{ background: "rgba(207,31,39,0.06)", border: "1px solid rgba(207,31,39,0.15)", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "var(--amoon-muted)", marginTop: 4 }}>
                ℹ️ Admin-created orders are auto-set to <strong style={{ color: "#00B4FF" }}>CONFIRMED</strong> status.
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                <button onClick={submitAddOrder} className="btn-red" style={{ flex: 1, padding: "11px" }}>Create Order</button>
                <button onClick={() => setShowAddOrder(false)} style={{ flex: 1, background: "transparent", border: "1px solid var(--amoon-border)", color: "var(--amoon-text)", borderRadius: 6, padding: "11px", cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
