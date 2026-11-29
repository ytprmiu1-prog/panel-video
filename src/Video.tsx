import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/* ============================================================
   TUTORIAL: TAMBAH PRODUK & ATUR STOK  (59 detik, 1080x1920, 30 fps)
   Gaya: label harga rak toko (kuning-hitam, garis gunting putus-putus)
   HP lurus, tanpa kartun, tanpa domain, tanpa musik/suara
   (narasi lewat text-to-speech TikTok saat unggah).
   Satu file ini saja: tempel/timpa src/Video.tsx
   ============================================================ */

const Y = "#FFD400";
const K = "#111111";
const W = "#FFFFFF";
const R = "#E5252A";
const G = "#16A34A";
const B = "#0061FF";
const FONT = "'Poppins','Segoe UI',Roboto,Arial,sans-serif";

// Durasi adegan (frame). Total WAJIB 1770 = 59 detik.
const D = [120, 180, 210, 210, 180, 180, 180, 150, 180, 180];
const TOTAL = D.reduce((a, b) => a + b, 0);
if (TOTAL !== 1770) {
  throw new Error("Total durasi harus 1770 frame (59 detik), sekarang " + TOTAL);
}

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const prog = (f: number, a: number, b: number) =>
  ease(interpolate(f, [a, b], [0, 1], clamp));
const typed = (s: string, f: number, start: number, speed = 3) =>
  s.slice(0, Math.max(0, Math.min(s.length, Math.floor((f - start) / speed))));
const rp = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");

// ---------- ukuran HP (lurus, tanpa rotasi) ----------
const PW = 580;
const PH = 1010;
const PL = 250;
const PT = 410;
const SC = (PW - 24) / 390; // skala isi layar
const DH = Math.round((PH - 24) / SC); // tinggi layar rancangan (~692)
const SHEET_H = 648;
const SHEET_TOP = DH - SHEET_H;

/* ============================================================
   KERANGKA UMUM
   ============================================================ */

const Fade: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 8, dur - 8, dur], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const Scene: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => {
  const from = D.slice(0, i).reduce((a, b) => a + b, 0);
  return (
    <Sequence from={from} durationInFrames={D[i]}>
      <Fade dur={D[i]}>{children}</Fade>
    </Sequence>
  );
};

const Bg: React.FC = () => (
  <AbsoluteFill style={{ background: Y }}>
    <AbsoluteFill
      style={{
        backgroundImage: "radial-gradient(rgba(0,0,0,0.10) 3px, transparent 3px)",
        backgroundSize: "54px 54px",
      }}
    />
    <div style={{ position: "absolute", left: 40, right: 40, top: 64, borderTop: "4px dashed rgba(0,0,0,0.35)" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 1846, borderTop: "4px dashed rgba(0,0,0,0.35)" }} />
    <div
      style={{
        position: "absolute", left: 0, right: 0, top: 1860, textAlign: "center",
        fontFamily: FONT, fontSize: 28, fontWeight: 700, color: "rgba(0,0,0,0.6)",
      }}
    >
      *Data contoh
    </div>
  </AbsoluteFill>
);

const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ background: K, color: Y, padding: "0 14px", borderRadius: 12, display: "inline-block" }}>
    {children}
  </span>
);

const Cap: React.FC<{ step?: number; children: React.ReactNode }> = ({ step, children }) => {
  const f = useCurrentFrame();
  const p = prog(f, 0, 14);
  return (
    <div
      style={{
        position: "absolute", left: 60, right: 60, top: 110, display: "flex", alignItems: "center", gap: 24,
        opacity: p, transform: `translateY(${(1 - p) * -40}px)`, fontFamily: FONT,
      }}
    >
      {step !== undefined && (
        <div
          style={{
            width: 100, height: 100, borderRadius: 50, background: K, color: Y, fontSize: 58, fontWeight: 900,
            display: "flex", alignItems: "center", justifyContent: "center", flex: "none",
          }}
        >
          {step}
        </div>
      )}
      <div style={{ fontSize: 60, fontWeight: 900, color: K, lineHeight: 1.1 }}>{children}</div>
    </div>
  );
};

const Pill: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 10 }) => {
  const f = useCurrentFrame();
  const p = prog(f, delay, delay + 12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
      <div
        style={{
          background: K, color: W, fontFamily: FONT, fontSize: 38, fontWeight: 700, padding: "14px 34px",
          borderRadius: 60, maxWidth: 960, textAlign: "center", boxShadow: "6px 6px 0 rgba(255,255,255,0.55)",
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Phone: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute", left: PL, top: PT, width: PW, height: PH, background: K, borderRadius: 70,
      padding: 12, boxSizing: "border-box", boxShadow: "16px 16px 0 rgba(0,0,0,0.85)",
    }}
  >
    <div style={{ width: PW - 24, height: PH - 24, borderRadius: 58, overflow: "hidden", position: "relative", background: "#f4f6fb" }}>
      <div style={{ width: 390, height: DH, transform: `scale(${SC})`, transformOrigin: "top left", position: "relative", fontFamily: FONT }}>
        {children}
      </div>
    </div>
  </div>
);

// ketukan jari (koordinat rancangan, di dalam HP)
const Tap: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame();
  const t = (f - at) / 18;
  if (t < 0 || t > 1) return null;
  return (
    <div
      style={{
        position: "absolute", left: x - 24, top: y - 24, width: 48, height: 48, borderRadius: 24,
        background: "rgba(0,97,255,0.35)", border: `3px solid ${B}`, boxSizing: "border-box",
        transform: `scale(${0.4 + t * 1.3})`, opacity: 1 - t, zIndex: 80,
      }}
    />
  );
};

/* ============================================================
   KOMPONEN TAMPILAN APLIKASI (meniru Kelola Usaha)
   ============================================================ */

const Cup: React.FC<{ s?: number; c?: string }> = ({ s = 60, c = "#8B5E3C" }) => (
  <svg width={s} height={s} viewBox="0 0 64 64">
    <path d="M14 18h36l-4 36a4 4 0 0 1-4 3H22a4 4 0 0 1-4-3z" fill={c} />
    <rect x="10" y="12" width="44" height="8" rx="3" fill="#333" />
    <rect x="40" y="2" width="5" height="14" rx="2" fill="#333" />
  </svg>
);
const Bread: React.FC<{ s?: number }> = ({ s = 60 }) => (
  <svg width={s} height={s} viewBox="0 0 64 64">
    <rect x="8" y="20" width="48" height="28" rx="10" fill="#D9963B" />
    <rect x="16" y="26" width="32" height="6" rx="3" fill="#F2C57C" />
  </svg>
);

const Header: React.FC<{ title: string }> = ({ title }) => (
  <div style={{ height: 56, background: B, color: W, display: "flex", alignItems: "center", padding: "0 16px", fontSize: 17, fontWeight: 800 }}>
    {title}
  </div>
);

const Nav: React.FC<{ active: "dasbor" | "kasir" | "stok" }> = ({ active }) => (
  <div
    style={{
      position: "absolute", left: 0, right: 0, bottom: 0, height: 64, background: W, borderTop: "1px solid #e5e5e5",
      display: "flex", alignItems: "center", justifyContent: "space-around", fontSize: 11, fontWeight: 700, zIndex: 5,
    }}
  >
    {(["dasbor", "kasir", "stok"] as const).map((k) => (
      <div key={k} style={{ color: active === k ? B : "#999", textAlign: "center" }}>
        <div style={{ width: 22, height: 22, margin: "0 auto 2px", borderRadius: 7, background: active === k ? B : "#d5d5d5" }} />
        {k === "dasbor" ? "Dasbor" : k === "kasir" ? "Kasir" : "Stok"}
      </div>
    ))}
  </div>
);

const Toggle: React.FC<{ habis: boolean }> = ({ habis }) => (
  <div
    style={{
      marginTop: 6, padding: "6px 0", borderRadius: 8, textAlign: "center", fontSize: 11, fontWeight: 800,
      background: habis ? "#ffebee" : "#eafaf1", color: habis ? R : G,
    }}
  >
    {habis ? "Stok Habis" : "Tersedia"}
  </div>
);

type CardProps = {
  name: string; price: string; sub?: string; thumb: React.ReactNode; badge?: string; gray?: boolean;
  tools?: boolean; glowPencil?: number; extra?: React.ReactNode;
};
const Card: React.FC<CardProps> = ({ name, price, sub, thumb, badge, gray, tools, glowPencil = 0, extra }) => (
  <div
    style={{
      background: W, borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      position: "relative", opacity: gray ? 0.55 : 1,
    }}
  >
    {badge && (
      <div style={{ position: "absolute", top: 8, left: 8, background: R, color: W, fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 8, zIndex: 2 }}>
        {badge}
      </div>
    )}
    {tools && (
      <div style={{ position: "absolute", top: 6, right: 6, display: "flex", flexDirection: "column", gap: 4, zIndex: 3 }}>
        <div
          style={{
            width: 26, height: 26, borderRadius: 8, background: "#eef2f9",
            boxShadow: glowPencil > 0 ? `0 0 0 ${4 + glowPencil * 4}px rgba(255,212,0,${0.9 * glowPencil})` : "none",
            border: glowPencil > 0 ? `2px solid ${B}` : "none", boxSizing: "border-box",
          }}
        />
        <div style={{ width: 26, height: 26, borderRadius: 8, background: "#ffebee" }} />
      </div>
    )}
    <div style={{ height: 84, background: "#f1f1f1", display: "flex", alignItems: "center", justifyContent: "center", filter: gray ? "grayscale(1)" : "none" }}>
      {thumb}
    </div>
    <div style={{ padding: 10 }}>
      <div style={{ fontSize: 12, fontWeight: 800, color: K }}>{name}</div>
      {sub && <div style={{ fontSize: 10, color: "#888" }}>{sub}</div>}
      <div style={{ fontSize: 13, fontWeight: 800, color: B, marginTop: 2 }}>{price}</div>
      {extra}
    </div>
  </div>
);

const NewCardManage: React.FC<{ habis: boolean; glowPencil?: number; glowMargin?: number }> = ({ habis, glowPencil = 0, glowMargin = 0 }) => (
  <Card
    name="Kopi Susu Gula Aren"
    price={rp(18000)}
    sub="2 Varian Harga"
    thumb={<Cup s={64} />}
    tools
    gray={false}
    glowPencil={glowPencil}
    extra={
      <>
        <div
          style={{
            marginTop: 4, fontSize: 10, fontWeight: 800, color: G, borderRadius: 6, padding: "1px 4px", display: "inline-block",
            background: glowMargin > 0 ? `rgba(255,212,0,${glowMargin})` : "transparent",
          }}
        >
          Untung {rp(9000)} (50%)
        </div>
        <Toggle habis={habis} />
      </>
    }
  />
);

const StokPage: React.FC<{ withNew?: boolean; habis?: boolean; glowPencil?: number; glowMargin?: number; btnGlow?: number }> = ({
  withNew = false, habis = false, glowPencil = 0, glowMargin = 0, btnGlow = 0,
}) => (
  <div style={{ position: "absolute", inset: 0, background: "#f4f6fb" }}>
    <Header title="Stok" />
    <div style={{ padding: "12px 14px 0" }}>
      <div
        style={{
          height: 44, borderRadius: 14, background: B, color: W, fontWeight: 800, fontSize: 13, display: "flex",
          alignItems: "center", justifyContent: "center", marginBottom: 12,
          boxShadow: btnGlow > 0 ? `0 0 0 ${btnGlow * 6}px rgba(255,212,0,${0.9 * btnGlow})` : "none",
        }}
      >
        + Tambah Produk Baru
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {withNew && <NewCardManage habis={habis} glowPencil={glowPencil} glowMargin={glowMargin} />}
        <Card name="Teh Manis" price={rp(8000)} sub="Tanpa varian khusus" thumb={<Cup s={60} c="#3E8E41" />} tools extra={<Toggle habis={false} />} />
        <Card name="Roti Bakar" price={rp(15000)} sub="Tanpa varian khusus" thumb={<Bread s={60} />} tools extra={<Toggle habis={false} />} />
      </div>
    </div>
    <Nav active="stok" />
  </div>
);

const DasborPage: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "#f4f6fb" }}>
    <Header title="Dasbor" />
    <div style={{ padding: 14 }}>
      <div style={{ borderRadius: 18, padding: 16, color: W, background: "linear-gradient(135deg,#0061ff,#60a5fa)", marginBottom: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.9 }}>Omset Hari Ini</div>
        <div style={{ fontSize: 26, fontWeight: 800 }}>{rp(450000)}</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <div style={{ borderRadius: 16, padding: 14, color: W, background: "linear-gradient(135deg,#00b09b,#96c93d)" }}>
          <div style={{ fontSize: 10, fontWeight: 700 }}>Laba Hari Ini</div>
          <div style={{ fontSize: 17, fontWeight: 800 }}>{rp(180000)}</div>
        </div>
        <div style={{ borderRadius: 16, padding: 14, color: W, background: "linear-gradient(135deg,#8e2de2,#c471ed)" }}>
          <div style={{ fontSize: 10, fontWeight: 700 }}>Total TRX</div>
          <div style={{ fontSize: 17, fontWeight: 800 }}>12</div>
        </div>
      </div>
    </div>
    <Nav active="dasbor" />
  </div>
);

const KasirPage: React.FC<{ habis?: boolean; cart?: boolean }> = ({ habis = false, cart = false }) => (
  <div style={{ position: "absolute", inset: 0, background: "#f4f6fb" }}>
    <Header title="Kasir" />
    <div style={{ padding: "12px 14px 0" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12, fontSize: 11, fontWeight: 800 }}>
        <div style={{ padding: "6px 14px", borderRadius: 20, background: B, color: W }}>Semua</div>
        <div style={{ padding: "6px 14px", borderRadius: 20, background: W, color: "#555" }}>Minuman</div>
        <div style={{ padding: "6px 14px", borderRadius: 20, background: W, color: "#555" }}>Makanan</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <Card name="Kopi Susu Gula Aren" price={rp(18000)} thumb={<Cup s={64} />} gray={habis} badge={habis ? "HABIS" : undefined} />
        <Card name="Teh Manis" price={rp(8000)} thumb={<Cup s={60} c="#3E8E41" />} />
        <Card name="Roti Bakar" price={rp(15000)} thumb={<Bread s={60} />} />
      </div>
    </div>
    {cart && (
      <div
        style={{
          position: "absolute", left: 14, right: 14, bottom: 76, height: 52, borderRadius: 16, background: K, color: W,
          display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px", zIndex: 6,
        }}
      >
        <div>
          <div style={{ fontSize: 16, fontWeight: 800 }}>{rp(18000)}</div>
          <div style={{ fontSize: 10, opacity: 0.8 }}>1 Item</div>
        </div>
        <div style={{ fontSize: 12, fontWeight: 800, color: Y }}>Bayar</div>
      </div>
    )}
    <Nav active="kasir" />
  </div>
);

const Dialog: React.FC<{ p: number; title: string; msg: string; ok?: boolean }> = ({ p, title, msg, ok = false }) => {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.5 * p})`, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 90 }}>
      <div style={{ width: 290, background: W, borderRadius: 22, padding: 22, textAlign: "center", transform: `scale(${0.85 + 0.15 * p})`, opacity: p }}>
        <div
          style={{
            width: 52, height: 52, borderRadius: 26, margin: "0 auto 10px", background: ok ? "#eafaf1" : "#fff4d6",
            color: ok ? G : "#d99100", fontSize: 30, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          {ok ? "\u2713" : "!"}
        </div>
        <div style={{ fontSize: 16, fontWeight: 800, color: K }}>{title}</div>
        <div style={{ fontSize: 12, color: "#666", margin: "6px 0 14px" }}>{msg}</div>
        <div style={{ background: B, color: W, borderRadius: 12, padding: "10px 0", fontSize: 13, fontWeight: 800 }}>OK</div>
      </div>
    </div>
  );
};

/* ---------- Form Tambah Produk (bottom sheet) ---------- */

const RY = { hdr: 14, cat: 58, photo: 110, name: 214, price: 266, modal: 318, bar: 370, stok: 422, vis: 474, vari: 526, save: 706 };

const Field: React.FC<{
  y: number; ph: string; val?: string; focus?: boolean; left?: string; tag?: string; right?: number;
}> = ({ y, ph, val, focus, left, tag, right = 16 }) => {
  const f = useCurrentFrame();
  const caret = focus && Math.floor(f / 8) % 2 === 0 ? "|" : "";
  return (
    <div
      style={{
        position: "absolute", left: 16, right, top: y, height: 44, borderRadius: 12, background: "#f3f5f9",
        border: focus ? `2px solid ${B}` : "2px solid transparent", borderLeft: left ? `5px solid ${left}` : undefined,
        display: "flex", alignItems: "center", padding: "0 12px", fontSize: 13, fontWeight: 700,
        color: val ? K : "#aaa", boxSizing: "border-box", whiteSpace: "nowrap", overflow: "hidden",
      }}
    >
      {val ? val : ph}
      {val ? caret : ""}
      {tag && (
        <div style={{ position: "absolute", right: 8, top: 10, fontSize: 10, fontWeight: 800, color: K, background: Y, borderRadius: 8, padding: "3px 8px" }}>
          {tag}
        </div>
      )}
    </div>
  );
};

type SheetProps = {
  scroll: number; rise?: number; name?: string; photo?: number; price?: string; modal?: string; barcode?: string;
  stok?: string; vis?: "1" | "0"; variants?: number; focus?: string; saveGlow?: number; tags?: { price?: boolean; modal?: boolean };
};
const Sheet: React.FC<SheetProps> = ({
  scroll, rise = 0, name = "", photo = 0, price = "", modal = "", barcode = "", stok = "", vis = "1", variants = 0,
  focus = "", saveGlow = 0, tags = {} as { price?: boolean; modal?: boolean },
}) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${0.5 * (1 - rise)})`, zIndex: 20 }} />
    <div
      style={{
        position: "absolute", left: 0, right: 0, bottom: 0, height: SHEET_H, background: W, borderRadius: "26px 26px 0 0",
        overflow: "hidden", zIndex: 30, transform: `translateY(${rise * SHEET_H}px)`,
      }}
    >
      <div style={{ position: "relative", width: 390, height: 790, transform: `translateY(${-scroll}px)` }}>
        <div style={{ position: "absolute", left: 16, right: 16, top: RY.hdr, height: 36, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: K }}>Tambah Produk</div>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: "#f0f0f0", textAlign: "center", lineHeight: "32px", fontWeight: 800, color: "#555" }}>x</div>
        </div>
        <div style={{ position: "absolute", left: 16, right: 16, top: RY.cat, height: 44, display: "flex", gap: 8 }}>
          <div style={{ flex: 1, borderRadius: 12, background: "#f3f5f9", display: "flex", alignItems: "center", padding: "0 12px", fontSize: 13, fontWeight: 700 }}>Minuman</div>
          <div style={{ width: 46, borderRadius: 12, background: "#eef2f9", color: B, fontSize: 22, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>+</div>
          <div style={{ width: 46, borderRadius: 12, background: "#fff3e0", color: "#e65100", fontSize: 18, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>=</div>
        </div>
        <div
          style={{
            position: "absolute", left: 16, right: 16, top: RY.photo, height: 88, borderRadius: 14, border: "2px dashed #ccc",
            background: "#fafafa", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: "#888",
          }}
        >
          {photo > 0 ? <div style={{ transform: `scale(${photo})` }}><Cup s={70} /></div> : "Tambah Foto"}
        </div>
        <Field y={RY.name} ph="Nama Produk Utama..." val={name} focus={focus === "name"} />
        <Field y={RY.price} ph="Harga Jual (Wajib)..." val={price} focus={focus === "price"} tag={tags.price ? "Wajib" : undefined} />
        <Field y={RY.modal} ph="Harga Modal / Beli (Opsional)..." val={modal} focus={focus === "modal"} left="#f5af19" tag={tags.modal ? "Opsional" : undefined} />
        <Field y={RY.bar} ph="Kode Barcode (Opsional)..." val={barcode} focus={focus === "bar"} right={72} />
        <div style={{ position: "absolute", right: 16, top: RY.bar, width: 50, height: 44, borderRadius: 12, background: "#eef2f9", color: B, fontSize: 11, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>
          SCAN
        </div>
        <Field y={RY.stok} ph="Jumlah Stok (Kosongkan = tidak dipantau)..." val={stok} focus={focus === "stok"} />
        <div
          style={{
            position: "absolute", left: 16, right: 16, top: RY.vis, height: 44, borderRadius: 12, background: "#f3f5f9",
            borderLeft: "5px solid #003fb3", display: "flex", alignItems: "center", padding: "0 12px", fontSize: 12, fontWeight: 700, color: K,
            boxSizing: "border-box",
          }}
        >
          {vis === "1" ? "Tampil di Kasir & Website Customer" : "Sembunyikan (Hanya untuk Kasir)"}
        </div>
        <div style={{ position: "absolute", left: 16, right: 16, top: RY.vari, height: 170, borderRadius: 16, background: "#f9f9f9", border: "1px solid #eee" }}>
          <div style={{ position: "absolute", left: 12, top: 10, fontSize: 10, fontWeight: 800, color: "#777" }}>Tambahkan Varian & Harga (Opsional):</div>
          {[["Sedang", "18000", "9000"], ["Besar", "22000", "11000"]].map((r, i) => {
            const o = Math.max(0, Math.min(1, variants - i));
            return (
              <div key={i} style={{ position: "absolute", left: 10, right: 10, top: 32 + i * 44, height: 38, display: "flex", gap: 5, opacity: o }}>
                <div style={{ flex: 1.2, background: W, border: "1px solid #ddd", borderRadius: 10, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", padding: "0 8px" }}>{r[0]}</div>
                <div style={{ flex: 1, background: W, border: "1px solid #ddd", borderRadius: 10, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", padding: "0 8px" }}>{r[1]}</div>
                <div style={{ flex: 1, background: "#fffbea", border: "1px solid #ffe9a8", borderRadius: 10, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", padding: "0 8px" }}>{r[2]}</div>
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 10, right: 10, top: 126, height: 34, borderRadius: 12, background: "#eef2f9", color: B, fontSize: 12, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>
            + Tambah Varian
          </div>
        </div>
        <div
          style={{
            position: "absolute", left: 16, right: 16, top: RY.save, height: 46, borderRadius: 14, background: B, color: W, fontSize: 14,
            fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: saveGlow > 0 ? `0 0 0 ${saveGlow * 6}px rgba(255,212,0,${0.9 * saveGlow})` : "none",
          }}
        >
          Simpan Data
        </div>
      </div>
    </div>
  </>
);

// posisi layar (koordinat rancangan) dari baris di dalam sheet
const sy = (row: number, scroll: number) => SHEET_TOP + row - scroll + 22;

/* ---------- Pemindai barcode ---------- */
const BARS = [3, 1, 2, 1, 1, 3, 2, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2];
const Scanner: React.FC<{ p: number; f: number }> = ({ p, f }) => {
  if (p <= 0) return null;
  const laser = 120 + ((Math.sin(f / 7) + 1) / 2) * 120;
  return (
    <div style={{ position: "absolute", inset: 0, background: "#0b0b0b", zIndex: 60, opacity: p }}>
      <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center", color: W, fontSize: 14, fontWeight: 700 }}>Arahkan kamera ke barcode</div>
      <div style={{ position: "absolute", left: 45, top: 140, width: 300, height: 300 }}>
        {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, yy], i) => (
          <div
            key={i}
            style={{
              position: "absolute", width: 40, height: 40, left: x ? undefined : 0, right: x ? 0 : undefined,
              top: yy ? undefined : 0, bottom: yy ? 0 : undefined,
              borderTop: yy ? "none" : `5px solid ${Y}`, borderBottom: yy ? `5px solid ${Y}` : "none",
              borderLeft: x ? "none" : `5px solid ${Y}`, borderRight: x ? `5px solid ${Y}` : "none",
            }}
          />
        ))}
        <div style={{ position: "absolute", left: 30, right: 30, top: 90, height: 120, background: W, borderRadius: 8, display: "flex", alignItems: "stretch", padding: "12px 14px", gap: 2 }}>
          {BARS.map((w, i) => (
            <div key={i} style={{ width: w * 2.2, background: i % 2 === 0 ? K : W }} />
          ))}
        </div>
        <div style={{ position: "absolute", left: 10, right: 10, top: laser - 120 + 60, height: 4, background: R, boxShadow: `0 0 14px ${R}` }} />
      </div>
    </div>
  );
};

/* ============================================================
   ADEGAN
   ============================================================ */

// 1. Hook (0-4 dtk)
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (d: number) => spring({ frame: f - d, fps, config: { damping: 11, mass: 0.7 } });
  const line = (txt: string, d: number, size: number, hi = false) => {
    const s = pop(d);
    return (
      <div style={{ transform: `scale(${Math.max(0, s)})`, opacity: Math.min(1, s * 2), marginBottom: 10, fontSize: size, fontWeight: 900, fontFamily: FONT, color: hi ? Y : K, background: hi ? K : "transparent", padding: hi ? "0 30px" : 0, borderRadius: 20, lineHeight: 1.05 }}>
        {txt}
      </div>
    );
  };
  const tag = prog(f, 62, 80);
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: 160, width: 190, height: 190, background: W, borderRadius: 40, border: `6px solid ${K}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${Math.max(0, pop(0))})`, boxShadow: "10px 10px 0 rgba(0,0,0,0.85)" }}>
        <Img src={staticFile("logo.png")} style={{ width: 150, height: 150, objectFit: "contain" }} />
      </div>
      <div style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {line("TAMBAH", 8, 170)}
        {line("PRODUK?", 18, 170)}
        {line("1 MENIT", 30, 130, true)}
        {line("BERES.", 42, 170)}
      </div>
      <div
        style={{
          position: "absolute", top: 1230, width: 640, background: W, border: `5px dashed ${K}`, borderRadius: 26, padding: "22px 30px", fontFamily: FONT,
          opacity: tag, transform: `translateY(${(1 - tag) * 60}px)`,
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 800, color: K }}>Kopi Susu Gula Aren</div>
        <div style={{ fontSize: 56, fontWeight: 900, color: B }}>{rp(18000)}</div>
      </div>
    </AbsoluteFill>
  );
};

// 2. Buka menu Stok, ketuk Tambah Produk Baru (4-10 dtk)
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const sw = prog(f, 34, 46);
  return (
    <AbsoluteFill>
      <Cap step={1}>Buka menu <Hi>Stok</Hi></Cap>
      <Pill>Lalu ketuk Tambah Produk Baru</Pill>
      <Phone>
        <DasborPage />
        <div style={{ position: "absolute", inset: 0, opacity: sw }}>
          <StokPage btnGlow={prog(f, 90, 105)} />
        </div>
        <Tap x={325} y={DH - 32} at={25} />
        <Tap x={195} y={90} at={105} />
      </Phone>
    </AbsoluteFill>
  );
};

// 3. Kategori, foto, nama (10-17 dtk)
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const rise = 1 - prog(f, 0, 18);
  const nm = typed("Kopi Susu Gula Aren", f, 120, 3);
  return (
    <AbsoluteFill>
      <Cap step={2}>Kategori, foto, <Hi>nama</Hi></Cap>
      <Pill>Kategori belum ada? Ketuk tombol +</Pill>
      <Phone>
        <StokPage />
        <Sheet scroll={0} rise={rise} photo={prog(f, 90, 106)} name={nm} focus={f > 115 ? "name" : ""} />
        <Tap x={297} y={SHEET_TOP + RY.cat + 22} at={50} />
        <Tap x={195} y={SHEET_TOP + RY.photo + 44} at={80} />
      </Phone>
    </AbsoluteFill>
  );
};

const NAME = "Kopi Susu Gula Aren";

// 4. Harga (17-24 dtk)
const S4: React.FC = () => {
  const f = useCurrentFrame();
  const sc = 150 * prog(f, 0, 20);
  const pr = typed("18000", f, 30, 5);
  const md = typed("9000", f, 100, 5);
  return (
    <AbsoluteFill>
      <Cap step={3}>Isi <Hi>harga</Hi></Cap>
      <Pill>Modal opsional, untung kebaca otomatis</Pill>
      <Phone>
        <StokPage />
        <Sheet scroll={sc} photo={1} name={NAME} price={pr} modal={md} tags={{ price: f > 30, modal: f > 100 }} focus={f < 95 ? "price" : "modal"} />
      </Phone>
    </AbsoluteFill>
  );
};

// 5. Barcode (24-30 dtk)
const S5: React.FC = () => {
  const f = useCurrentFrame();
  const sc = 150 + 100 * prog(f, 0, 20);
  const sp = prog(f, 35, 45) * (1 - prog(f, 116, 128));
  const code = typed("8991234560012", f, 126, 1);
  return (
    <AbsoluteFill>
      <Cap step={4}><Hi>Barcode</Hi> opsional</Cap>
      <Pill>Ketik kode atau scan lewat kamera</Pill>
      <Phone>
        <StokPage />
        <Sheet scroll={sc} photo={1} name={NAME} price="18000" modal="9000" barcode={code} focus={f > 125 ? "bar" : ""} />
        <Tap x={353} y={sy(RY.bar, 250)} at={25} />
        <Scanner p={sp} f={f} />
      </Phone>
    </AbsoluteFill>
  );
};

// 6. Jumlah stok (30-36 dtk)
const S6: React.FC = () => {
  const f = useCurrentFrame();
  const sc = 250 + 50 * prog(f, 0, 20);
  const st = typed("24", f, 45, 6);
  const tg = prog(f, 80, 94);
  return (
    <AbsoluteFill>
      <Cap step={5}>Isi jumlah <Hi>stok</Hi></Cap>
      <Pill>Kosong = tidak dipantau</Pill>
      <Phone>
        <StokPage />
        <Sheet scroll={sc} photo={1} name={NAME} price="18000" modal="9000" barcode="8991234560012" stok={st} focus="stok" />
        <div
          style={{
            position: "absolute", left: 16, top: sy(RY.stok, 300) + 28, background: K, color: Y, fontSize: 12, fontWeight: 800, padding: "6px 12px",
            borderRadius: 10, zIndex: 40, opacity: tg, transform: `translateY(${(1 - tg) * 10}px)`,
          }}
        >
          Kosongkan = tidak dipantau
        </div>
      </Phone>
    </AbsoluteFill>
  );
};

// 7. Tampil dan varian (36-42 dtk)
const S7: React.FC = () => {
  const f = useCurrentFrame();
  const sc = 300 + 100 * prog(f, 0, 20);
  const vis: "1" | "0" = f >= 55 && f < 95 ? "0" : "1";
  const variants = prog(f, 110, 124) + prog(f, 140, 154);
  return (
    <AbsoluteFill>
      <Cap step={6}>Tampil <Hi>{"&"}</Hi> varian</Cap>
      <Pill>Khusus kasir? Ada ukuran? Atur di sini</Pill>
      <Phone>
        <StokPage />
        <Sheet scroll={sc} photo={1} name={NAME} price="18000" modal="9000" barcode="8991234560012" stok="24" vis={vis} variants={variants} />
        <Tap x={195} y={sy(RY.vis, 400)} at={50} />
        <Tap x={195} y={sy(RY.vis, 400)} at={92} />
        <Tap x={195} y={sy(RY.vari + 128 - 5, 400)} at={105} />
        <Tap x={195} y={sy(RY.vari + 128 - 5, 400)} at={135} />
      </Phone>
    </AbsoluteFill>
  );
};

// 8. Simpan (42-47 dtk)
const S8: React.FC = () => {
  const f = useCurrentFrame();
  const sc = 400 + 160 * prog(f, 0, 20);
  const dlg = prog(f, 48, 58) * (1 - prog(f, 82, 90));
  const rise = prog(f, 84, 104);
  return (
    <AbsoluteFill>
      <Cap step={7}><Hi>Simpan</Hi>, beres</Cap>
      <Pill>Untungnya langsung kelihatan</Pill>
      <Phone>
        <StokPage withNew glowMargin={prog(f, 108, 120)} />
        <Sheet scroll={sc} rise={rise} photo={1} name={NAME} price="18000" modal="9000" barcode="8991234560012" stok="24" variants={2} saveGlow={prog(f, 25, 38)} />
        <Tap x={195} y={sy(RY.save, 560)} at={40} />
        <Dialog p={dlg} title="Sukses" msg="Tersimpan!" ok />
      </Phone>
    </AbsoluteFill>
  );
};

// 9. Atur stok manual (47-53 dtk)
const S9: React.FC = () => {
  const f = useCurrentFrame();
  const habis = f >= 50;
  const ks = prog(f, 100, 114);
  const dlg = prog(f, 138, 148);
  return (
    <AbsoluteFill>
      <Cap step={8}>Atur <Hi>stok</Hi> sekali ketuk</Cap>
      <Pill>Stok Habis: di kasir otomatis tertutup</Pill>
      <Phone>
        <StokPage withNew habis={habis} />
        <div style={{ position: "absolute", inset: 0, opacity: ks }}>
          <KasirPage habis />
        </div>
        <Tap x={102} y={303} at={42} />
        <Tap x={100} y={150} at={128} />
        <Dialog p={dlg} title="Stok Habis" msg="Maaf, stok produk ini sedang kosong." />
      </Phone>
    </AbsoluteFill>
  );
};

// 10. Stok jalan sendiri, edit, penutup (53-59 dtk)
const S10: React.FC = () => {
  const f = useCurrentFrame();
  const phaseB = prog(f, 58, 70);
  const num = f >= 35 ? 23 : 24;
  const tag = prog(f, 8, 20);
  const end = prog(f, 124, 140);
  const logo = prog(f, 132, 150);
  return (
    <AbsoluteFill>
      <Cap>Stok <Hi>jalan sendiri</Hi></Cap>
      <Pill>{f < 62 ? "Tiap ada penjualan, stok berkurang otomatis" : "Mau ubah data? Ketuk ikon pensil"}</Pill>
      <Phone>
        <KasirPage cart />
        <div style={{ position: "absolute", inset: 0, opacity: phaseB }}>
          <StokPage withNew glowPencil={prog(f, 74, 88)} />
        </div>
        <Tap x={195} y={DH - 94} at={26} />
        <Tap x={171} y={143} at={92} />
        <div
          style={{
            position: "absolute", left: 14, right: 14, top: 128, zIndex: 40, background: K, color: W, borderRadius: 14,
            padding: "10px 14px", opacity: tag * (1 - phaseB), display: "flex", justifyContent: "space-between", alignItems: "center",
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700 }}>Stok Kopi Susu</div>
          <div style={{ fontSize: 22, fontWeight: 900, color: Y }}>{num === 24 ? "24" : "24 \u2192 23"}</div>
        </div>
      </Phone>
      <AbsoluteFill style={{ opacity: end, alignItems: "center", justifyContent: "center", background: Y }}>
        <div style={{ width: 340, height: 340, background: W, borderRadius: 70, border: `7px solid ${K}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.7 + 0.3 * logo})`, opacity: logo, boxShadow: "14px 14px 0 rgba(0,0,0,0.85)" }}>
          <Img src={staticFile("logo.png")} style={{ width: 270, height: 270, objectFit: "contain" }} />
        </div>
        <div style={{ marginTop: 60, fontFamily: FONT, fontSize: 100, fontWeight: 900, color: K, opacity: logo }}>Kelola Usaha</div>
        <div style={{ marginTop: 20, fontFamily: FONT, fontSize: 52, fontWeight: 800, background: K, color: Y, padding: "6px 32px", borderRadius: 20, opacity: logo }}>
          Stok rapi, jualan tenang
        </div>
        <div style={{ marginTop: 36, fontFamily: FONT, fontSize: 36, fontWeight: 700, color: K, opacity: logo }}>Cari di Play Store</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================
   VIDEO UTAMA
   ============================================================ */

export const Video: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      <Scene i={0}><S1 /></Scene>
      <Scene i={1}><S2 /></Scene>
      <Scene i={2}><S3 /></Scene>
      <Scene i={3}><S4 /></Scene>
      <Scene i={4}><S5 /></Scene>
      <Scene i={5}><S6 /></Scene>
      <Scene i={6}><S7 /></Scene>
      <Scene i={7}><S8 /></Scene>
      <Scene i={8}><S9 /></Scene>
      <Scene i={9}><S10 /></Scene>
      <div style={{ position: "absolute", left: 0, bottom: 0, height: 14, width: `${(f / TOTAL) * 100}%`, background: K }} />
    </AbsoluteFill>
  );
};

export default Video;
