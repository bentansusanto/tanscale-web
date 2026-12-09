import * as React from "react";
import {
  LayoutDashboard,
  Globe,
  Package,
  BarChart3,
  Users,
  Settings,
  HelpCircle,
  Search,
  Bell,
  MoreHorizontal,
  ArrowUpRight,
  Calendar,
  Pause,
  Play,
} from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type ViewKey = "ringkasan" | "laporan";

interface MetricItem {
  label: string;
  value: string;
  sublabel: string;
  delta: string;
}

const metricsByView: Record<ViewKey, MetricItem[]> = {
  ringkasan: [
    {
      label: "Proyek Web Aktif",
      value: "18",
      sublabel: "Sedang dikerjakan",
      delta: "+24%",
    },
    {
      label: "Website Live",
      value: "42",
      sublabel: "Terindeks & cepat",
      delta: "+16%",
    },
    {
      label: "Produk Terjual",
      value: "312",
      sublabel: "Template & kit bulan ini",
      delta: "+38%",
    },
    {
      label: "Konversi Campaign",
      value: "4,8%",
      sublabel: "Rata-rata 30 hari",
      delta: "+1,2%",
    },
  ],
  laporan: [
    {
      label: "Trafik Organik",
      value: "64,2K",
      sublabel: "Kunjungan SEO bulanan",
      delta: "+41%",
    },
    {
      label: "Skor Kecepatan",
      value: "98",
      sublabel: "Rata-rata PageSpeed",
      delta: "+6 pt",
    },
    {
      label: "Leads Masuk",
      value: "1.240",
      sublabel: "Dari landing page klien",
      delta: "+29%",
    },
    {
      label: "Retensi Klien",
      value: "92%",
      sublabel: "Lanjut paket growth",
      delta: "+4%",
    },
  ],
};

const barDataByView: Record<
  ViewKey,
  Array<{ label: string; height: number; value: string; highlight?: boolean }>
> = {
  ringkasan: [
    { label: "1 DES", height: 42, value: "420" },
    { label: "2 DES", height: 68, value: "680" },
    { label: "3 DES", height: 84, value: "840" },
    { label: "4 DES", height: 56, value: "560" },
    { label: "5 DES", height: 76, value: "760" },
    { label: "6 DES", height: 92, value: "920", highlight: true },
    { label: "7 DES", height: 64, value: "640" },
    { label: "8 DES", height: 79, value: "790" },
  ],
  laporan: [
    { label: "M1", height: 50, value: "12,4K" },
    { label: "M2", height: 62, value: "15,8K" },
    { label: "M3", height: 71, value: "18,2K" },
    { label: "M4", height: 66, value: "16,9K" },
    { label: "M5", height: 85, value: "21,5K" },
    { label: "M6", height: 95, value: "24,1K", highlight: true },
    { label: "M7", height: 82, value: "20,8K" },
    { label: "M8", height: 89, value: "22,6K" },
  ],
};

const sidebarItems = [
  { id: "dashboard", label: "Ringkasan", icon: LayoutDashboard },
  { id: "web", label: "Proyek Web", icon: Globe },
  { id: "produk", label: "Produk Digital", icon: Package },
  { id: "analitik", label: "Analitik SEO", icon: BarChart3 },
  { id: "klien", label: "Tim & Klien", icon: Users },
];

export function DashboardShowcase() {
  const [view, setView] = React.useState<ViewKey>("ringkasan");
  const [activeNav, setActiveNav] = React.useState("dashboard");
  const [hoveredBar, setHoveredBar] = React.useState<number | null>(5);
  const [timerRunning, setTimerRunning] = React.useState(false);
  const [seconds, setSeconds] = React.useState(2 * 3600 + 34 * 60 + 7);

  React.useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const formatTime = (total: number) => {
    const h = String(Math.floor(total / 3600)).padStart(2, "0");
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const metrics = metricsByView[view];
  const bars = barDataByView[view];

  return (
    <div
      className="surface-elevated mx-auto mt-14 max-w-5xl rounded-3xl border border-white/12 bg-[#0a0a0b] p-2.5 sm:p-4"
      aria-label="Pratinjau dashboard kerja Tanscale"
    >
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[200px_1fr]">
        {/* Left Sidebar */}
        <aside className="hidden flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0e0e10] p-3.5 lg:flex">
          <div className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    if (item.id === "analitik") setView("laporan");
                    if (item.id === "dashboard") setView("ringkasan");
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer",
                    isSelected
                      ? "bg-white/10 text-white"
                      : "text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200"
                  )}
                >
                  <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-1 border-t border-white/[0.07] pt-3">
            <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-neutral-500">
              <Settings className="size-3.5" aria-hidden="true" />
              <span>Pengaturan</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-neutral-500">
              <HelpCircle className="size-3.5" aria-hidden="true" />
              <span>Bantuan</span>
            </div>
          </div>
        </aside>

        {/* Main Panel */}
        <div className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-[#0d0d0f] p-4 sm:p-5">
          {/* Top Greeting Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#121214] px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-white">
                Halo, Partner Tanscale
              </p>
              <p className="text-xs text-neutral-400">
                Pantau progres web, penjualan produk digital, dan performa iklan dalam satu layar.
              </p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-neutral-900 text-neutral-400"
              >
                <Search className="size-3.5" />
              </span>
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-neutral-900 text-neutral-400"
              >
                <Bell className="size-3.5" />
              </span>
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-neutral-900 text-neutral-400"
              >
                <MoreHorizontal className="size-3.5" />
              </span>
            </div>
          </div>

          {/* Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Tabs
              value={view}
              onValueChange={(v) => setView(v as ViewKey)}
              className="gap-0"
            >
              <TabsList>
                <TabsTrigger value="ringkasan">Ringkasan</TabsTrigger>
                <TabsTrigger value="laporan">Laporan SEO</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="flex items-center gap-2 text-[11px] text-neutral-400">
              <span className="rounded-full border border-white/10 bg-neutral-900/90 px-3 py-1">
                7 Hari Terakhir
              </span>
              <span className="hidden rounded-full border border-white/10 bg-neutral-900/90 px-3 py-1 sm:inline-block">
                Terbaru
              </span>
            </div>
          </div>

          {/* Middle Grid: 2x2 Metrics + Analytics Bar Chart */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            {/* 2x2 KPI Cards */}
            <div className="grid grid-cols-2 gap-3 md:col-span-6">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121214] p-3.5 transition-colors hover:border-white/18"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-medium text-neutral-400">
                      {m.label}
                    </span>
                    <ArrowUpRight
                      className="size-3.5 text-neutral-500"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3">
                    <p className="font-display text-2xl font-semibold tracking-tight text-white">
                      {m.value}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-1 text-[11px]">
                      <span className="truncate text-neutral-500">
                        {m.sublabel}
                      </span>
                      <span className="shrink-0 font-medium text-neutral-200">
                        {m.delta}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bar Chart Card */}
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121214] p-4 md:col-span-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-neutral-200">
                    Analitik Performa
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    {view === "ringkasan"
                      ? "Interaksi & klik harian"
                      : "Pertumbuhan trafik mingguan"}
                  </p>
                </div>
                {hoveredBar !== null && bars[hoveredBar] && (
                  <span className="rounded-full border border-white/15 bg-neutral-900 px-2.5 py-0.5 text-[11px] font-medium text-white">
                    {bars[hoveredBar].label}: {bars[hoveredBar].value}
                  </span>
                )}
              </div>

              <div
                className="mt-5 flex h-36 items-end justify-between gap-2 px-1"
                role="img"
                aria-label="Grafik batang performa mingguan dalam nuansa monokrom"
              >
                {bars.map((bar, index) => {
                  const isFocused = hoveredBar === index;
                  return (
                    <button
                      key={`${bar.label}-${index}`}
                      type="button"
                      onMouseEnter={() => setHoveredBar(index)}
                      onFocus={() => setHoveredBar(index)}
                      aria-label={`${bar.label}: ${bar.value}`}
                      className="group flex h-full flex-1 flex-col items-center justify-end gap-2 cursor-pointer"
                    >
                      <div className="flex h-full w-full items-end">
                        <div
                          style={{ height: `${bar.height}%` }}
                          className={cn(
                            "w-full rounded-t-md transition-all duration-200",
                            isFocused
                              ? "bg-white"
                              : bar.highlight
                              ? "bg-neutral-400"
                              : "bg-neutral-800 group-hover:bg-neutral-500"
                          )}
                        />
                      </div>
                      <span className="text-[10px] font-medium text-neutral-500">
                        {bar.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom 3-Card Row */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {/* Progress Donut */}
            <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#121214] p-3.5">
              <div className="relative flex size-14 shrink-0 items-center justify-center">
                <svg
                  viewBox="0 0 36 36"
                  className="size-14 -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4"
                    strokeDasharray="88"
                    strokeDashoffset="14"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-[11px] font-semibold text-white">
                  84%
                </span>
              </div>
              <div>
                <p className="text-[11px] text-neutral-400">Progres Sprint</p>
                <p className="font-display text-lg font-semibold text-white">
                  84%
                </p>
                <p className="text-[11px] text-neutral-500">
                  Siap rilis pekan ini
                </p>
              </div>
            </div>

            {/* Reminder / Schedule */}
            <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#121214] p-3.5">
              <div>
                <p className="text-[11px] text-neutral-500">Agenda Terdekat</p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  Review Funnel & SEO
                </p>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400">
                  <Calendar className="size-3" aria-hidden="true" />
                  14:00 WIB
                </span>
                <a
                  href="#kontak"
                  className="rounded-full border border-white/15 bg-neutral-900 px-3 py-1 text-[11px] font-medium text-neutral-100 transition-colors hover:bg-white hover:text-neutral-950"
                >
                  Jadwalkan
                </a>
              </div>
            </div>

            {/* Sprint Tracker */}
            <div className="flex flex-col items-center justify-between rounded-xl border border-white/[0.08] bg-[#121214] p-3.5 text-center">
              <p className="text-[11px] text-neutral-400">Durasi Optimasi</p>
              <p className="my-1 font-display text-xl font-semibold tabular-nums tracking-tight text-white">
                {formatTime(seconds)}
              </p>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={
                  timerRunning ? "Jeda penghitung waktu" : "Mulai penghitung waktu"
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-neutral-900 px-3 py-1 text-[11px] font-medium text-neutral-200 transition-colors hover:bg-white hover:text-neutral-950 cursor-pointer"
              >
                {timerRunning ? (
                  <>
                    <Pause className="size-3" aria-hidden="true" />
                    <span>Jeda</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3" aria-hidden="true" />
                    <span>Mulai</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
