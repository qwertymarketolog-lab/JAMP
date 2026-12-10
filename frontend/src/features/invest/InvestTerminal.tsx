import { useMemo, useState } from "react";

type Asset = {
  id: string;
  name: string;
  symbol: string;
  kind: string;
  network: string;
  accent: string;
  glyph: string;
};

const assets: Asset[] = [
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC", kind: "Crypto asset", network: "Bitcoin network", accent: "from-amber-400/25 via-orange-500/10 to-transparent", glyph: "₿" },
  { id: "ethereum", name: "Ethereum", symbol: "ETH", kind: "Crypto asset", network: "Ethereum network", accent: "from-indigo-300/25 via-violet-500/10 to-transparent", glyph: "◆" },
  { id: "solana", name: "Solana", symbol: "SOL", kind: "Crypto asset", network: "Solana network", accent: "from-emerald-300/20 via-fuchsia-500/10 to-transparent", glyph: "≋" },
  { id: "zcash", name: "Zcash", symbol: "ZEC", kind: "Crypto asset", network: "Zcash network", accent: "from-yellow-300/20 via-amber-500/10 to-transparent", glyph: "ⓩ" },
  { id: "hyperliquid", name: "Hyperliquid", symbol: "HYPE", kind: "Crypto asset", network: "Hyperliquid network", accent: "from-cyan-300/20 via-blue-500/10 to-transparent", glyph: "H" },
];

const pqDimensions = [
  ["Cryptographic inventory", "Primitive inventory and protocol use sites"],
  ["Attack-surface exposure", "Public-key exposure and harvest-now/decrypt-later relevance"],
  ["PQC algorithm selection", "Selected standard and version"],
  ["Production implementation", "Mainnet / production implementation evidence"],
  ["Coverage", "Accounts, funds, validators, bridges, signing and recovery"],
  ["Migration mechanism", "Key rotation, migration path and user participation"],
  ["Compatibility controls", "Downgrade, replay and legacy compatibility protections"],
  ["Independent review", "External cryptographic and implementation review"],
  ["Operational validation", "Performance, key/signature sizes and failure behavior"],
  ["Governance and rollout", "Rollout, rollback and legacy-algorithm sunset"],
] as const;

type Tab = "overview" | "market" | "fundamentals" | "technology" | "security" | "post-quantum" | "evidence";

const tabs: { id: Tab; label: string }[] = [
  { id: "overview", label: "Обзор" },
  { id: "market", label: "Рынок" },
  { id: "fundamentals", label: "Фундаментал" },
  { id: "technology", label: "Технология" },
  { id: "security", label: "Безопасность" },
  { id: "post-quantum", label: "Post-Quantum" },
  { id: "evidence", label: "Доказательства" },
];

function AssetArtwork({ asset }: { asset: Asset }) {
  return (
    <div className={`relative flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${asset.accent} from-[#121d31] via-[#0d1525] to-[#080e19]`}>
      <div className="absolute inset-0 opacity-30" aria-hidden="true" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.08) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div className="absolute h-40 w-40 rounded-full border border-white/10 shadow-[0_0_90px_rgba(56,189,248,.10)]" />
      <div className="absolute h-32 w-32 rounded-full border border-white/10" />
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-black/30 text-5xl text-white shadow-2xl backdrop-blur-sm">{asset.glyph}</div>
      <span className="absolute bottom-3 left-3 rounded-md border border-white/10 bg-black/35 px-2 py-1 text-[9px] font-semibold tracking-[.16em] text-slate-400">ILLUSTRATIVE · NOT OFFICIAL MEDIA</span>
    </div>
  );
}

function StateLabel({ children = "NOT_ASSESSED" }: { children?: string }) {
  return <span className="inline-flex items-center rounded-md border border-slate-600/70 bg-slate-800/50 px-2 py-1 font-mono text-[10px] font-semibold tracking-wide text-slate-300">{children}</span>;
}

function Metric({ label, value, note }: { label: string; value: string; note: string }) {
  return <div className="rounded-xl border border-white/[.07] bg-white/[.025] p-4">
    <div className="text-[10px] font-semibold uppercase tracking-[.15em] text-slate-500">{label}</div>
    <div className="mt-3 text-xl font-semibold tracking-tight text-slate-200">{value}</div>
    <div className="mt-1 text-[10px] text-slate-500">{note}</div>
  </div>;
}

export function InvestTerminal() {
  const [selectedId, setSelectedId] = useState("bitcoin");
  const [tab, setTab] = useState<Tab>("overview");
  const [query, setQuery] = useState("");
  const selected = assets.find((asset) => asset.id === selectedId) ?? assets[0];
  const filtered = useMemo(() => assets.filter((asset) => `${asset.name} ${asset.symbol}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return <div className="mx-auto max-w-[1600px] space-y-6">
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.2em] text-sky-300"><span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> JAMP / INVESTMENT INTELLIGENCE</div>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">Инвестиционный терминал</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">Досье активов, рыночные наблюдения и доказательная оценка рисков в одном рабочем пространстве.</p>
      </div>
      <div className="rounded-xl border border-amber-400/30 bg-amber-400/[.06] px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-200"><span className="h-2 w-2 rounded-full bg-amber-300" /> DEMO DATA — NOT LIVE</div>
        <div className="mt-1 text-[10px] text-amber-100/60">Источники и рыночные API ещё не подключены</div>
      </div>
    </div>

    <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="space-y-4">
        <div className="rounded-2xl border border-white/10 bg-[#0c1422] p-4">
          <div className="flex items-center justify-between"><h3 className="text-xs font-semibold text-slate-200">Универсум активов</h3><span className="text-[10px] text-slate-500">{assets.length} assets</span></div>
          <label className="mt-4 flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2">
            <span className="text-slate-500" aria-hidden="true">⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Найти актив…" aria-label="Поиск актива" className="min-w-0 flex-1 bg-transparent text-xs text-slate-200 outline-none placeholder:text-slate-600" />
          </label>
          <div className="mt-3 space-y-1">
            {filtered.map((asset) => <button key={asset.id} type="button" onClick={() => { setSelectedId(asset.id); setTab("overview"); }} aria-pressed={selected.id === asset.id} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${selected.id === asset.id ? "border-sky-400/30 bg-sky-400/[.08]" : "border-transparent hover:bg-white/[.04]"}`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-slate-700/80 to-slate-950 text-lg text-slate-200">{asset.glyph}</span>
              <span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-slate-200">{asset.name}</span><span className="mt-1 block text-[10px] text-slate-500">{asset.symbol} · {asset.kind}</span></span>
              <StateLabel />
            </button>)}
            {filtered.length === 0 && <p className="p-3 text-xs text-slate-500">Актив не найден.</p>}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-[#0c1422] p-4">
          <div className="text-xs font-semibold text-slate-200">Состояние источников</div>
          <div className="mt-4 space-y-3 text-xs">
            {["Market data", "Issuer filings", "Protocol releases", "Security advisories"].map((name) => <div key={name} className="flex items-center justify-between gap-2"><span className="text-slate-400">{name}</span><StateLabel>NOT_CONNECTED</StateLabel></div>)}
          </div>
        </div>
      </aside>

      <section className="min-w-0 space-y-5">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,.9fr)]">
          <div className="rounded-2xl border border-white/10 bg-[#0c1422] p-4 md:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><div className="text-[10px] uppercase tracking-[.18em] text-slate-500">Asset dossier / {selected.kind}</div><h3 className="mt-2 text-2xl font-semibold text-white">{selected.name}</h3><div className="mt-1 text-xs text-slate-400">{selected.symbol} · {selected.network}</div></div>
              <StateLabel>IDENTITY_NOT_VERIFIED</StateLabel>
            </div>
            <div className="mt-5"><AssetArtwork asset={selected} /></div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500"><span>Asset media: illustrative placeholder</span><span>Official media: UNKNOWN</span></div>
          </div>
          <div className="grid grid-cols-2 gap-3 content-start">
            <Metric label="Последняя цена" value="UNKNOWN" note="Нет подключённого источника" />
            <Metric label="Изменение 24ч" value="UNKNOWN" note="Нет временного ряда" />
            <Metric label="Объём" value="UNKNOWN" note="Провайдер не выбран" />
            <Metric label="Капитализация" value="UNKNOWN" note="Методология не определена" />
            <div className="col-span-2 rounded-2xl border border-white/10 bg-[#0c1422] p-4">
              <div className="flex items-center justify-between gap-3"><span className="text-xs font-semibold text-slate-200">Рыночная динамика</span><StateLabel>NO_DATA</StateLabel></div>
              <div className="mt-4 flex h-28 items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/10 text-center">
                <div><div className="text-sm text-slate-400">График ожидает данные</div><div className="mt-1 text-[10px] text-slate-600">Никакие цены или точки не синтезируются</div></div>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c1422]">
          <div className="flex gap-1 overflow-x-auto border-b border-white/[.07] p-2" role="tablist" aria-label="Разделы досье актива">
            {tabs.map((item) => <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} onClick={() => setTab(item.id)} className={`shrink-0 rounded-lg px-3 py-2 text-xs transition ${tab === item.id ? "bg-sky-400/10 text-sky-200" : "text-slate-500 hover:bg-white/[.04] hover:text-slate-300"}`}>{item.label}</button>)}
          </div>
          <div className="p-4 md:p-5">
            {tab === "post-quantum" ? <div>
              <div className="flex flex-wrap items-center justify-between gap-3"><div><h4 className="text-sm font-semibold text-slate-100">Post-Quantum Readiness</h4><p className="mt-1 text-xs text-slate-500">Десять независимых измерений. Общий процент готовности не рассчитывается.</p></div><StateLabel>NOT_ASSESSED</StateLabel></div>
              <div className="mt-5 grid gap-2">
                {pqDimensions.map(([title, description], index) => <div key={title} className="grid gap-2 rounded-xl border border-white/[.07] bg-black/10 p-3 md:grid-cols-[32px_minmax(0,1fr)_auto] md:items-center">
                  <span className="font-mono text-xs text-slate-600">{String(index + 1).padStart(2, "0")}</span>
                  <div><div className="text-xs font-medium text-slate-200">{title}</div><div className="mt-1 text-[10px] text-slate-500">{description}</div></div>
                  <StateLabel>NOT_ASSESSED</StateLabel>
                </div>)}
              </div>
              <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/[.04] p-3 text-xs leading-5 text-amber-100/70">Статус означает отсутствие проведённой оценки в JAMP INVEST. Это не вывод о наличии или отсутствии постквантовой защиты у протокола.</p>
            </div> : tab === "evidence" ? <div>
              <div className="flex flex-wrap items-center justify-between gap-3"><div><h4 className="text-sm font-semibold text-slate-100">Evidence ledger</h4><p className="mt-1 text-xs text-slate-500">Ни один источник не подключён к демонстрационному экрану.</p></div><StateLabel>NO_EVIDENCE_CAPTURED</StateLabel></div>
              <div className="mt-5 rounded-xl border border-dashed border-white/10 p-8 text-center"><div className="text-sm text-slate-300">Доказательств пока нет</div><div className="mt-2 text-xs text-slate-500">После подключения источников здесь появятся первичные документы, время получения, digest и связи с утверждениями.</div></div>
            </div> : <div>
              <div className="flex flex-wrap items-center justify-between gap-3"><div><h4 className="text-sm font-semibold text-slate-100">{tabs.find((item) => item.id === tab)?.label}</h4><p className="mt-1 text-xs text-slate-500">Досье {selected.name} · {selected.symbol}</p></div><StateLabel>NOT_ASSESSED</StateLabel></div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-white/[.07] bg-black/10 p-4"><div className="text-xs font-semibold text-slate-300">Наблюдения</div><p className="mt-2 text-xs leading-5 text-slate-500">Нет захваченных первичных наблюдений для этого раздела.</p></div>
                <div className="rounded-xl border border-white/[.07] bg-black/10 p-4"><div className="text-xs font-semibold text-slate-300">Пробелы и ограничения</div><p className="mt-2 text-xs leading-5 text-slate-500">Провайдер, методология и период оценки не определены. Положительный вывод заблокирован.</p></div>
              </div>
            </div>}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[.07] pt-3 text-[10px] text-slate-600"><span>JAMP INVEST · Evidence-first asset intelligence</span><span>Market feed: NOT_CONNECTED · Assessment: NOT_ASSESSED</span></div>
      </section>
    </div>
  </div>;
}
