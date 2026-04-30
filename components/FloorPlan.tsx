"use client";

import { useMemo, useState } from "react";

type TableStatus = "available" | "selected" | "booked";

type TableDef = {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  chairOn: "top" | "bottom";
};

const TABLES: TableDef[] = [
  { id: "T1", label: "Table 1", x: 70, y: 75, w: 70, h: 60, chairOn: "top" },
  { id: "T2", label: "Table 2", x: 152, y: 75, w: 70, h: 60, chairOn: "top" },
  { id: "T3", label: "Table 3", x: 234, y: 75, w: 70, h: 60, chairOn: "top" },
  { id: "T4", label: "Table 4", x: 316, y: 75, w: 70, h: 60, chairOn: "top" },
  { id: "T5", label: "Table 5", x: 398, y: 75, w: 70, h: 60, chairOn: "top" },
  { id: "T6", label: "Table 6", x: 480, y: 75, w: 70, h: 60, chairOn: "top" },
  { id: "T7", label: "Table 7", x: 562, y: 75, w: 70, h: 60, chairOn: "top" },

  { id: "B1", label: "Table 8", x: 75, y: 425, w: 70, h: 60, chairOn: "top" },
  { id: "B2", label: "Table 9", x: 155, y: 425, w: 70, h: 60, chairOn: "top" },
  { id: "B3", label: "Table 10", x: 235, y: 425, w: 70, h: 60, chairOn: "top" },
  { id: "B4", label: "Table 11", x: 315, y: 425, w: 70, h: 60, chairOn: "top" },
  { id: "B5", label: "Table 12", x: 395, y: 425, w: 70, h: 60, chairOn: "top" },
  { id: "B6", label: "Table 13", x: 475, y: 425, w: 70, h: 60, chairOn: "top" },
];

const PRE_BOOKED = new Set<string>(["T3", "B4"]);

const SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];

const DURATIONS = ["1 hour", "2 hours", "3 hours", "Half day (4 hrs)", "Full day"];

export function FloorPlan() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [bookedIds, setBookedIds] = useState<Set<string>>(PRE_BOOKED);
  const [name, setName] = useState("");
  const [slot, setSlot] = useState(SLOTS[2]);
  const [duration, setDuration] = useState(DURATIONS[1]);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  const selectedTable = useMemo(
    () => TABLES.find((t) => t.id === selectedId) ?? null,
    [selectedId]
  );

  const statusFor = (id: string): TableStatus => {
    if (bookedIds.has(id)) return "booked";
    if (id === selectedId) return "selected";
    return "available";
  };

  const handleTableClick = (id: string) => {
    if (bookedIds.has(id)) return;
    setSelectedId(id === selectedId ? null : id);
    setConfirmedId(null);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || !name.trim()) return;
    setBookedIds((prev) => new Set(prev).add(selectedId));
    setConfirmedId(selectedId);
    setSelectedId(null);
    setName("");
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      <div className="lg:col-span-8">
        <div className="relative bg-cream border-2 border-coffee/15 p-3 sm:p-5 shadow-xl shadow-coffee/10">
          <div className="absolute top-2 left-3 font-mono text-[10px] uppercase tracking-widest text-coffee/40">
            Floor Plan · Top View
          </div>
          <svg
            viewBox="0 0 760 560"
            className="w-full h-auto"
            role="img"
            aria-label="Lib.brew floor plan"
          >
            <rect
              x="40"
              y="50"
              width="680"
              height="450"
              fill="#F1E7D2"
              stroke="#3E2A1F"
              strokeWidth="10"
            />

            <line
              x1="660"
              y1="50"
              x2="660"
              y2="345"
              stroke="#3E2A1F"
              strokeWidth="6"
            />
            <line
              x1="555"
              y1="345"
              x2="660"
              y2="345"
              stroke="#3E2A1F"
              strokeWidth="6"
            />
            <line
              x1="555"
              y1="345"
              x2="555"
              y2="500"
              stroke="#3E2A1F"
              strokeWidth="6"
            />

            <rect
              x="668"
              y="58"
              width="44"
              height="280"
              fill="#EBE0C8"
              stroke="#3E2A1F"
              strokeWidth="2"
            />

            <rect
              x="676"
              y="100"
              width="28"
              height="42"
              rx="3"
              fill="#3E2A1F"
              opacity="0.85"
            />
            <circle cx="690" cy="121" r="3" fill="#C9913A" />

            <circle
              cx="690"
              cy="200"
              r="18"
              fill="#3E2A1F"
              opacity="0.85"
            />
            <circle cx="690" cy="200" r="10" fill="#C9913A" opacity="0.9" />
            <rect
              x="688"
              y="218"
              width="4"
              height="6"
              fill="#3E2A1F"
            />

            <rect
              x="563"
              y="353"
              width="89"
              height="139"
              fill="#EBE0C8"
              stroke="#3E2A1F"
              strokeWidth="2"
            />
            <text
              x="608"
              y="427"
              textAnchor="middle"
              fontFamily="var(--font-oswald), sans-serif"
              fontSize="22"
              fontWeight="700"
              fill="#3E2A1F"
              letterSpacing="2"
            >
              CR
            </text>

            <g>
              <rect
                x="55"
                y="505"
                width="30"
                height="30"
                fill="none"
                stroke="#3E2A1F"
                strokeWidth="3"
              />
              <path
                d="M 85 535 A 30 30 0 0 1 55 505"
                fill="none"
                stroke="#3E2A1F"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
            </g>

            {TABLES.map((t) => (
              <FloorTable
                key={t.id}
                table={t}
                status={statusFor(t.id)}
                onClick={() => handleTableClick(t.id)}
              />
            ))}
          </svg>
        </div>

        <Legend />
      </div>

      <aside className="lg:col-span-4 lg:sticky lg:top-6">
        <div className="bg-cream border-2 border-coffee/15 p-5 sm:p-6 shadow-xl shadow-coffee/10">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber mb-3">
            ◦ Booking
          </div>

          {confirmedId ? (
            <Confirmation
              tableLabel={
                TABLES.find((t) => t.id === confirmedId)?.label ?? confirmedId
              }
              onAnother={() => setConfirmedId(null)}
            />
          ) : selectedTable ? (
            <form onSubmit={handleConfirm} className="space-y-5">
              <div>
                <div className="font-display text-2xl text-coffee font-semibold">
                  {selectedTable.label}
                </div>
                <div className="text-coffee/60 text-sm mt-1">
                  {selectedTable.chairOn === "top"
                    ? "Window-side row"
                    : "Lounge row"}
                </div>
              </div>

              <Field label="Your name">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Juan dela Cruz"
                  className="w-full bg-transparent border-b border-coffee/30 px-1 py-2 text-coffee placeholder:text-coffee/30 focus:outline-none focus:border-amber transition-colors"
                />
              </Field>

              <Field label="Start time">
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full bg-transparent border-b border-coffee/30 px-1 py-2 text-coffee focus:outline-none focus:border-amber transition-colors"
                >
                  {SLOTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>

              <Field label="Duration">
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-transparent border-b border-coffee/30 px-1 py-2 text-coffee focus:outline-none focus:border-amber transition-colors"
                >
                  {DURATIONS.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </Field>

              <button
                type="submit"
                className="w-full bg-coffee text-cream py-3 font-medium tracking-wide hover:bg-amber hover:text-coffee transition-colors"
              >
                Confirm Reservation
              </button>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="w-full text-xs font-mono uppercase tracking-widest text-coffee/50 hover:text-amber transition-colors"
              >
                Cancel
              </button>
            </form>
          ) : (
            <EmptyState />
          )}
        </div>

        <p className="text-xs text-coffee/50 mt-4 leading-relaxed px-1">
          ₱39 / hour drop-in · ₱399 / week student · ₱499 / week regular.
          Reservations hold your seat for 15 minutes past the start time.
        </p>
      </aside>
    </div>
  );
}

function FloorTable({
  table,
  status,
  onClick,
}: {
  table: TableDef;
  status: TableStatus;
  onClick: () => void;
}) {
  const palette = {
    available: { fill: "#F5EDE0", stroke: "#3E2A1F", chair: "#A0876B" },
    selected: { fill: "#C9913A", stroke: "#3E2A1F", chair: "#3E2A1F" },
    booked: { fill: "#D8C9B0", stroke: "#7A5C4A", chair: "#7A5C4A" },
  }[status];

  const chairY =
    table.chairOn === "top" ? table.y - 28 : table.y + table.h + 4;

  return (
    <g
      onClick={onClick}
      style={{ cursor: status === "booked" ? "not-allowed" : "pointer" }}
      className="transition-opacity"
    >
      <rect
        x={table.x + 6}
        y={chairY}
        width={table.w - 12}
        height={24}
        rx="3"
        fill={palette.chair}
        opacity={status === "booked" ? 0.55 : 0.85}
      />

      <rect
        x={table.x}
        y={table.y}
        width={table.w}
        height={table.h}
        rx="4"
        fill={palette.fill}
        stroke={palette.stroke}
        strokeWidth={status === "selected" ? 3 : 2}
      />

      <text
        x={table.x + table.w / 2}
        y={table.y + table.h / 2 + 4}
        textAnchor="middle"
        fontFamily="var(--font-jetbrains-mono), monospace"
        fontSize="11"
        fontWeight="600"
        fill={status === "selected" ? "#3E2A1F" : "#3E2A1F"}
        opacity={status === "booked" ? 0.4 : 0.85}
        pointerEvents="none"
      >
        {table.id}
      </text>

      {status === "booked" && (
        <text
          x={table.x + table.w / 2}
          y={table.y + table.h / 2 + 18}
          textAnchor="middle"
          fontFamily="var(--font-jetbrains-mono), monospace"
          fontSize="8"
          fill="#7A5C4A"
          pointerEvents="none"
        >
          BOOKED
        </text>
      )}
    </g>
  );
}

function Legend() {
  const items: { label: string; status: TableStatus }[] = [
    { label: "Available", status: "available" },
    { label: "Selected", status: "selected" },
    { label: "Booked", status: "booked" },
  ];
  const swatch = {
    available: "bg-cream border-coffee",
    selected: "bg-amber border-coffee",
    booked: "bg-sand border-coffee/40",
  };
  return (
    <div className="flex flex-wrap gap-4 sm:gap-6 mt-5 px-1 text-xs font-mono uppercase tracking-widest text-coffee/70">
      {items.map((i) => (
        <div key={i.label} className="flex items-center gap-2">
          <span className={`w-4 h-4 border-2 ${swatch[i.status]}`} />
          {i.label}
        </div>
      ))}
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] uppercase tracking-[0.25em] text-coffee/50 mb-1">
        {label}
      </span>
      {children}
    </label>
  );
}

function EmptyState() {
  return (
    <div className="py-6 text-center">
      <div className="font-display text-lg text-coffee mb-2">
        Pick a table to begin.
      </div>
      <p className="text-sm text-coffee/60 leading-relaxed">
        Tap any open table on the floor plan. Chairs marked grey are already
        booked for today.
      </p>
    </div>
  );
}

function Confirmation({
  tableLabel,
  onAnother,
}: {
  tableLabel: string;
  onAnother: () => void;
}) {
  return (
    <div className="py-2">
      <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber mb-2">
        ◦ Confirmed
      </div>
      <div className="font-display text-2xl text-coffee font-semibold mb-2">
        {tableLabel} is yours.
      </div>
      <p className="text-sm text-coffee/70 leading-relaxed mb-5">
        We&apos;ll keep your seat warm. Show up within 15 minutes of your
        start time and our barista will pull your first shot.
      </p>
      <button
        type="button"
        onClick={onAnother}
        className="w-full border border-coffee/30 text-coffee py-3 text-sm font-medium tracking-wide hover:bg-coffee hover:text-cream transition-colors"
      >
        Book Another Table
      </button>
    </div>
  );
}
