import { ArrowRight, BedDouble, Bus, MapPin, Mic, Plane, Search, Sparkles } from 'lucide-react'

const labels = {
  dashboard: 'velzon / dashboard',
  travel: 'travelease / booking',
  inventory: 'inventory / stock',
  map: 'nepal / explore',
  speech: 'notes / speech',
  records: 'erecordbook / students',
}

function Chrome({ label }) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.015] px-3 py-2">
      <div className="flex items-center gap-1" aria-hidden="true">
        <span className="size-1.5 rounded-full bg-[#FF5F57]/80" />
        <span className="size-1.5 rounded-full bg-[#FEBC2E]/80" />
        <span className="size-1.5 rounded-full bg-[#28C840]/80" />
      </div>
      <span className="font-mono text-[0.52rem] tracking-[0.08em] text-slate-500">{label}</span>
      <span className="size-3 rounded-[3px] border border-white/10" aria-hidden="true" />
    </div>
  )
}

function TinyBar({ className = '', style }) {
  return <span className={`block rounded-full bg-white/15 ${className}`} style={style} aria-hidden="true" />
}

function DashboardVisual({ accent }) {
  return (
    <div className="flex h-full gap-2">
      <aside className="flex w-8 flex-col items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.025] p-1.5">
        <span
          className="grid size-4 place-items-center rounded-[4px] text-[6px] font-bold text-slate-950"
          style={{ backgroundColor: accent }}
        >
          V
        </span>
        {[0, 1, 2, 3].map((item) => (
          <span
            key={item}
            className={`h-1 w-4 rounded-full ${item === 0 ? 'bg-white/30' : 'bg-white/10'}`}
            aria-hidden="true"
          />
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <TinyBar className="h-1 w-14 bg-white/30" />
            <TinyBar className="h-1 w-9 bg-white/10" />
          </div>
          <span
            className="rounded-[3px] px-1.5 py-0.5 text-[5px] font-semibold text-slate-950"
            style={{ backgroundColor: accent }}
          >
            + New
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((item) => (
            <div key={item} className="rounded-md border border-white/[0.06] bg-white/[0.03] p-1.5">
              <TinyBar className="h-1 w-6 bg-white/15" />
              <div className="mt-1.5 flex items-end justify-between">
                <TinyBar className="h-1.5 w-8 bg-white/30" />
                <span
                  className="h-1 w-1 rounded-full"
                  style={{ backgroundColor: item === 1 ? '#34D399' : accent }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="relative flex-1 overflow-hidden rounded-md border border-white/[0.06] bg-white/[0.025] p-2">
          <div className="flex items-center justify-between">
            <TinyBar className="h-1 w-12 bg-white/25" />
            <div className="flex items-center gap-1">
              <span className="size-1 rounded-full" style={{ backgroundColor: accent }} />
              <span className="h-1 w-4 rounded-full bg-white/10" />
            </div>
          </div>
          <svg
            viewBox="0 0 200 70"
            preserveAspectRatio="none"
            className="absolute inset-x-2 bottom-2 h-[58%] w-[calc(100%-1rem)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dashboard-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            {[14, 32, 50].map((y) => (
              <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="0.6" />
            ))}
            <path
              d="M0 52 C18 50 24 38 40 40 S62 54 80 44 S100 20 122 28 S148 46 164 34 S184 18 200 22 L200 70 L0 70 Z"
              fill="url(#dashboard-area)"
            />
            <path
              d="M0 52 C18 50 24 38 40 40 S62 54 80 44 S100 20 122 28 S148 46 164 34 S184 18 200 22"
              fill="none"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function TravelVisual({ accent }) {
  return (
    <div className="flex h-full flex-col gap-1.5">
      <div className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.035] p-1.5">
        <Search size={8} className="text-slate-500" aria-hidden="true" />
        <span className="text-[6px] text-slate-400">Kathmandu</span>
        <ArrowRight size={7} className="text-slate-600" aria-hidden="true" />
        <span className="text-[6px] text-slate-400">Pokhara</span>
        <span className="ml-auto rounded-[3px] px-1.5 py-0.5 text-[5px] font-semibold text-slate-950" style={{ backgroundColor: accent }}>
          Search
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.18fr_0.82fr] gap-1.5">
        <div className="flex flex-col rounded-md border border-white/[0.07] bg-white/[0.03] p-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Bus size={8} style={{ color: accent }} aria-hidden="true" />
              <span className="text-[5px] font-medium text-slate-300">Kathmandu</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[5px] font-medium text-slate-300">Pokhara</span>
              <Plane size={8} style={{ color: accent }} aria-hidden="true" />
            </div>
          </div>
          <div className="relative mt-2.5 h-px bg-white/10">
            <span className="absolute -top-1 left-0 size-2 rounded-full border border-white/20 bg-[#0A111F]" />
            <span className="absolute -top-1 right-0 size-2 rounded-full" style={{ backgroundColor: accent }} />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0A111F] px-1">
              <Plane size={7} style={{ color: accent }} aria-hidden="true" />
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[5px] text-slate-500">
            <span>07:30 AM</span>
            <span>6h 20m</span>
            <span>01:50 PM</span>
          </div>
          <div className="mt-auto flex items-center justify-between rounded-[4px] border border-white/[0.06] bg-white/[0.025] p-1.5">
            <span className="text-[5px] text-slate-400">Deluxe · 32 seats</span>
            <span className="text-[6px] font-semibold" style={{ color: accent }}>
              NPR 1,850
            </span>
          </div>
        </div>

        <div className="flex flex-col rounded-md border border-white/[0.07] bg-white/[0.03] p-2">
          <div className="flex items-center justify-between">
            <span className="text-[5px] font-medium text-slate-300">Select seat</span>
            <span className="text-[5px]" style={{ color: accent }}>
              A2
            </span>
          </div>
          <div className="mt-1.5 grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, index) => (
              <span
                key={index}
                className="grid aspect-square place-items-center rounded-[2px] border border-white/10 text-[4px] text-slate-600"
                style={
                  index === 1
                    ? { backgroundColor: accent, borderColor: accent, color: '#06101f' }
                    : undefined
                }
              >
                {index === 1 ? 'A2' : ''}
              </span>
            ))}
          </div>
          <div className="mt-1.5 flex gap-[2px]" aria-hidden="true">
            {[3, 1, 2, 1, 3, 1, 2, 3, 1, 2, 1, 3].map((width, index) => (
              <span key={index} className="h-2.5 bg-slate-500/50" style={{ width: `${width}px` }} />
            ))}
          </div>
          <span className="mt-auto text-center text-[5px] text-slate-500">E-ticket · PDF</span>
        </div>
      </div>
    </div>
  )
}

function InventoryVisual({ accent }) {
  return (
    <div className="flex h-full gap-1.5">
      <aside className="flex w-16 flex-col gap-1 rounded-md border border-white/[0.06] bg-white/[0.025] p-1.5">
        <TinyBar className="mb-1 h-1 w-9 bg-white/30" />
        {[10, 8, 12, 7].map((width, index) => (
          <span
            key={index}
            className="flex h-3 items-center gap-1 rounded-[3px] px-1"
            style={index === 1 ? { backgroundColor: `${accent}22` } : undefined}
          >
            <span
              className="size-1 rounded-[1px]"
              style={{ backgroundColor: index === 1 ? accent : 'rgba(255,255,255,0.2)' }}
            />
            <span
              className="h-1 rounded-full"
              style={{
                width: `${width}px`,
                backgroundColor: index === 1 ? `${accent}99` : 'rgba(255,255,255,0.1)',
              }}
            />
          </span>
        ))}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col rounded-md border border-white/[0.06] bg-white/[0.025]">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-2 py-1.5">
          <div>
            <span className="block text-[6px] font-medium text-slate-300">Product inventory</span>
            <span className="block text-[5px] text-slate-600">Stock overview</span>
          </div>
          <span className="rounded-[3px] px-1.5 py-0.5 text-[5px] font-semibold text-slate-950" style={{ backgroundColor: accent }}>
            + Add
          </span>
        </div>
        <div className="flex-1 space-y-1 p-1.5">
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              className="flex items-center gap-1.5 rounded-[3px] border border-white/[0.04] bg-white/[0.02] px-1.5 py-1"
            >
              <span className="size-3 rounded-[2px] border border-white/10" style={{ backgroundColor: `${accent}18` }} />
              <span className="h-1 w-10 rounded-full bg-white/15" />
              <span className="ml-auto h-1 w-5 rounded-full bg-white/10" />
              <span
                className="rounded-full px-1 py-0.5 text-[4px] font-medium"
                style={
                  row === 2
                    ? { backgroundColor: 'rgba(248,113,113,0.14)', color: '#FCA5A5' }
                    : { backgroundColor: 'rgba(52,211,153,0.12)', color: '#6EE7B7' }
                }
              >
                {row === 2 ? 'Low' : 'In stock'}
              </span>
            </div>
          ))}
        </div>
        <div className="border-t border-white/[0.06] px-2 py-1.5">
          <div className="flex items-center justify-between text-[5px] text-slate-500">
            <span>Stock level</span>
            <span style={{ color: accent }}>72%</span>
          </div>
          <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[72%] rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>
      </div>
    </div>
  )
}

function MapVisual({ accent }) {
  const pins = [
    { label: 'Pokhara', left: '30%', top: '54%' },
    { label: 'Kathmandu', left: '61%', top: '32%' },
    { label: 'Chitwan', left: '47%', top: '72%' },
  ]

  return (
    <div className="relative h-full overflow-hidden rounded-md border border-white/[0.07] bg-[#0B1420]">
      <svg viewBox="0 0 300 160" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g stroke="rgba(148,163,184,0.1)" strokeWidth="0.7" fill="none">
          <path d="M-10 40 C40 15 70 55 110 38 S180 8 230 28 S290 50 310 30" />
          <path d="M-10 78 C40 48 80 92 120 70 S190 36 235 62 S285 84 310 64" />
          <path d="M-10 116 C45 88 75 130 125 106 S195 76 240 100 S288 122 310 100" />
          <path d="M20 -10 C46 24 26 64 52 90 S84 130 70 170" />
          <path d="M108 -10 C126 30 106 72 132 98 S160 140 148 170" />
          <path d="M206 -10 C222 26 204 66 228 92 S254 134 242 170" />
        </g>
        <path
          d="M90 87 C118 70 142 64 171 58"
          stroke={accent}
          strokeWidth="1.4"
          strokeDasharray="4 4"
          fill="none"
          opacity="0.85"
        />
        <circle cx="90" cy="87" r="2.5" fill={accent} />
      </svg>

      {pins.map((pin) => (
        <div
          key={pin.label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: pin.left, top: pin.top }}
        >
          <span className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0A111F]/90 px-1.5 py-0.5 backdrop-blur">
            <MapPin size={7} style={{ color: accent }} aria-hidden="true" />
            <span className="text-[5px] text-slate-300">{pin.label}</span>
          </span>
        </div>
      ))}

      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded-[4px] border border-white/10 bg-[#0A111F]/90 p-1.5 backdrop-blur">
        <div className="flex items-center gap-1.5">
          <span className="grid size-4 place-items-center rounded-[3px]" style={{ backgroundColor: `${accent}20` }}>
            <BedDouble size={7} style={{ color: accent }} aria-hidden="true" />
          </span>
          <div>
            <span className="block text-[5px] font-medium text-slate-300">Lakeside stay</span>
            <span className="block text-[4px] text-slate-600">Hotels · Pokhara</span>
          </div>
        </div>
        <span className="text-[5px]" style={{ color: accent }}>
          View route
        </span>
      </div>
    </div>
  )
}

function SpeechVisual({ accent }) {
  const bars = [5, 10, 6, 14, 9, 18, 11, 22, 13, 18, 8, 15, 6, 11, 5, 9, 4]

  return (
    <div className="grid h-full grid-cols-[0.84fr_1.16fr] gap-1.5">
      <div className="flex flex-col items-center justify-center rounded-md border border-white/[0.07] bg-white/[0.03] p-2">
        <span className="relative grid size-9 place-items-center rounded-full" style={{ backgroundColor: `${accent}1a` }}>
          <span className="absolute inline-flex size-full animate-ping rounded-full" style={{ backgroundColor: `${accent}18` }} />
          <Mic size={12} style={{ color: accent }} aria-hidden="true" />
        </span>
        <div className="mt-2 flex h-6 items-center gap-[2px]" aria-hidden="true">
          {bars.map((height, index) => (
            <span
              key={index}
              className="w-[2px] rounded-full"
              style={{
                height: `${height}px`,
                backgroundColor: index % 3 === 0 ? accent : `${accent}66`,
              }}
            />
          ))}
        </div>
        <span className="mt-1 text-[5px] text-slate-500">Listening in Nepali…</span>
      </div>

      <div className="flex flex-col rounded-md border border-white/[0.07] bg-white/[0.03] p-2">
        <div className="flex items-center justify-between">
          <span className="text-[6px] font-medium text-slate-300">New note</span>
          <span className="rounded-[3px] px-1 py-0.5 text-[4px]" style={{ backgroundColor: `${accent}20`, color: accent }}>
            Auto-saved
          </span>
        </div>
        <div className="mt-2 rounded-[3px] border border-white/[0.05] bg-white/[0.02] p-1.5">
          <p className="text-[6px] leading-3 text-slate-300">आजको यात्रा योजना</p>
          <p className="mt-1 text-[5px] leading-3 text-slate-500">काठमाडौंबाट पोखरा जाने योजना…</p>
          <div className="mt-1.5 space-y-1">
            <span className="block h-1 w-full rounded-full bg-white/10" />
            <span className="block h-1 w-4/5 rounded-full bg-white/10" />
            <span className="block h-1 w-3/5 rounded-full bg-white/10" />
          </div>
        </div>
        <div className="mt-auto flex items-center gap-1">
          <span className="h-1 w-6 rounded-full bg-white/10" />
          <span className="h-1 w-4 rounded-full bg-white/10" />
          <Sparkles size={6} className="ml-auto" style={{ color: accent }} aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

function RecordsVisual({ accent }) {
  return (
    <div className="flex h-full flex-col rounded-md border border-white/[0.07] bg-white/[0.025]">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-2 py-1.5">
        <div>
          <span className="block text-[6px] font-medium text-slate-300">Student records</span>
          <span className="block text-[5px] text-slate-600">Spring Boot · MySQL</span>
        </div>
        <span className="rounded-[3px] px-1.5 py-0.5 text-[5px] font-semibold text-slate-950" style={{ backgroundColor: accent }}>
          + New record
        </span>
      </div>

      <div className="grid grid-cols-[1.4fr_0.8fr_0.7fr] gap-1 border-b border-white/[0.06] px-2 py-1 text-[4px] uppercase tracking-wider text-slate-600">
        <span>Student</span>
        <span>Program</span>
        <span className="text-right">Actions</span>
      </div>

      <div className="flex-1 space-y-1 p-1.5">
        {[0, 1, 2, 3].map((row) => (
          <div
            key={row}
            className="grid grid-cols-[1.4fr_0.8fr_0.7fr] items-center gap-1 rounded-[3px] border border-white/[0.04] bg-white/[0.02] px-1.5 py-1"
          >
            <div className="flex items-center gap-1">
              <span
                className="grid size-3 place-items-center rounded-full text-[4px] font-bold text-slate-950"
                style={{ backgroundColor: `${accent}bb` }}
              >
                {String.fromCharCode(65 + row)}
              </span>
              <span className="h-1 w-7 rounded-full bg-white/15" />
            </div>
            <span className="h-1 w-5 rounded-full bg-white/10" />
            <div className="flex items-center justify-end gap-[3px]">
              <span className="size-1.5 rounded-[1px]" style={{ backgroundColor: `${accent}66` }} />
              <span className="size-1.5 rounded-[1px] bg-white/15" />
              <span className="size-1.5 rounded-[1px] bg-white/10" />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] px-2 py-1.5 text-[5px] text-slate-500">
        <span>Showing 4 of 4 records</span>
        <span className="flex gap-1">
          <span className="rounded-[2px] border border-white/10 px-1">Prev</span>
          <span className="rounded-[2px] px-1 text-slate-950" style={{ backgroundColor: accent }}>
            Next
          </span>
        </span>
      </div>
    </div>
  )
}

export function ProjectVisual({ variant, accent = '#60A5FA', className = '' }) {
  const renderVisual = () => {
    switch (variant) {
      case 'dashboard':
        return <DashboardVisual accent={accent} />
      case 'travel':
        return <TravelVisual accent={accent} />
      case 'inventory':
        return <InventoryVisual accent={accent} />
      case 'map':
        return <MapVisual accent={accent} />
      case 'speech':
        return <SpeechVisual accent={accent} />
      case 'records':
        return <RecordsVisual accent={accent} />
      default:
        return <DashboardVisual accent={accent} />
    }
  }

  return (
    <div className={`relative aspect-[16/10] overflow-hidden bg-[#0A111F] ${className}`}>
      <div
        className="pointer-events-none absolute -left-12 -top-16 size-44 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-10 size-40 rounded-full opacity-10 blur-3xl"
        style={{ backgroundColor: accent }}
        aria-hidden="true"
      />
      <div className="relative flex h-full flex-col">
        <Chrome label={labels[variant] ?? 'project / preview'} />
        <div className="min-h-0 flex-1 p-2.5 sm:p-3">{renderVisual()}</div>
      </div>
    </div>
  )
}
