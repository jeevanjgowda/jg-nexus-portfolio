import { useMemo, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { ThermoForgeCanvas } from '../scenes/ThermoForgeCanvas';
import type { MajorProject } from '../data/portfolioData';

export function ProjectVisualizer({ type }: { type: MajorProject['visualType'] }) {
  switch (type) {
    case 'thermoforge':
      return <ThermoForgeCanvas />;
    case 'direction-ai':
      return <DirectionAiVisualizer />;
    case 'expense-tracker':
      return <ExpenseTrackerVisualizer />;
    case 'taskflow':
      return <TaskFlowVisualizer />;
    case 'vehicle-dbms':
      return <VehicleDbmsVisualizer />;
  }
}

/* 02. DIRECTION-AI — Live Multi-Variable Neural Decision Engine */
function DirectionAiVisualizer() {
  const [weights, setWeights] = useState<[number, number, number]>([0.78, 0.54, 0.86]);
  const [activeInput, setActiveInput] = useState<number>(0);

  const labels = ['Feature X₁', 'Feature X₂', 'Feature X₃'];

  const hiddenActivations = useMemo(() => {
    const [x1, x2, x3] = weights;
    const h1 = Math.min(1, x1 * 0.62 + x2 * 0.38);
    const h2 = Math.min(1, x2 * 0.55 + x3 * 0.45);
    const h3 = Math.min(1, x1 * 0.35 + x3 * 0.65);
    return [h1, h2, h3];
  }, [weights]);

  const outputScore = useMemo(() => {
    const [h1, h2, h3] = hiddenActivations;
    return h1 * 0.36 + h2 * 0.34 + h3 * 0.3;
  }, [hiddenActivations]);

  const updateWeight = (idx: number, val: number) => {
    setWeights((prev) => {
      const next: [number, number, number] = [...prev];
      next[idx] = val;
      return next;
    });
    setActiveInput(idx);
  };

  return (
    <div className="flex flex-col justify-between rounded-lg border border-[#B8C1CC]/15 bg-[#101318] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8C1CC]/12 pb-3 font-mono-tabular text-[11px] text-[#858F9C]">
        <span>Multi-Variable Evaluation Graph</span>
        <span className="text-[#D9A65B]">Decision Vector: {outputScore.toFixed(2)}</span>
      </div>

      <div className="my-4">
        <svg viewBox="0 0 460 210" className="w-full" aria-label="Neural decision flow diagram">
          {[40, 105, 170].map((iy, idx) =>
            [50, 105, 160].map((hy, hIdx) => {
              const strength = weights[idx] * hiddenActivations[hIdx];
              const isFocus = activeInput === idx;
              return (
                <line
                  key={`${idx}-${hIdx}`}
                  x1="82"
                  y1={iy}
                  x2="225"
                  y2={hy}
                  stroke={isFocus ? '#69DFFF' : '#387BFF'}
                  strokeOpacity={0.18 + strength * 0.65}
                  strokeWidth={0.8 + strength * 1.9}
                />
              );
            }),
          )}

          {[50, 105, 160].map((hy, hIdx) => (
            <line
              key={`out-${hIdx}`}
              x1="235"
              y1={hy}
              x2="372"
              y2="105"
              stroke="#D9A65B"
              strokeOpacity={0.25 + hiddenActivations[hIdx] * 0.65}
              strokeWidth={1 + hiddenActivations[hIdx] * 1.8}
            />
          ))}

          {labels.map((lbl, idx) => {
            const cy = 40 + idx * 65;
            const selected = activeInput === idx;
            return (
              <g key={lbl} onClick={() => setActiveInput(idx)} className="cursor-pointer">
                <circle
                  cx="70"
                  cy={cy}
                  r={11 + weights[idx] * 5}
                  fill={selected ? '#387BFF' : '#1C222B'}
                  stroke={selected ? '#69DFFF' : '#858F9C'}
                  strokeWidth="1.5"
                />
                <text x="12" y={cy + 4} className="fill-[#B8C1CC] font-mono text-[10px]">
                  X{idx + 1} · {weights[idx].toFixed(1)}
                </text>
              </g>
            );
          })}

          {[50, 105, 160].map((cy, idx) => (
            <g key={`h-${idx}`}>
              <circle
                cx="230"
                cy={cy}
                r="14"
                fill="#080A0E"
                stroke="#69DFFF"
                strokeOpacity={0.45 + hiddenActivations[idx] * 0.55}
                strokeWidth="1.6"
              />
              <text
                x="230"
                y={cy + 3.5}
                textAnchor="middle"
                className="fill-[#69DFFF] font-mono text-[9px]"
              >
                {hiddenActivations[idx].toFixed(2)}
              </text>
            </g>
          ))}

          <circle
            cx="388"
            cy="105"
            r="22"
            fill="#1C222B"
            stroke="#D9A65B"
            strokeWidth="2"
          />
          <text
            x="388"
            y="109"
            textAnchor="middle"
            className="fill-[#D9A65B] font-mono text-[11px] font-semibold"
          >
            {outputScore.toFixed(2)}
          </text>
        </svg>
      </div>

      {/* Live Weight Controls */}
      <div className="grid grid-cols-1 gap-3 border-t border-[#B8C1CC]/12 pt-3.5 sm:grid-cols-3">
        {labels.map((lbl, idx) => (
          <div key={lbl}>
            <div className="flex items-center justify-between font-mono-tabular text-[11px] text-[#B8C1CC]">
              <span>{lbl}</span>
              <span className="text-[#69DFFF]">{weights[idx].toFixed(2)}</span>
            </div>
            <input
              type="range"
              aria-label={`Adjust ${lbl}`}
              min={0.1}
              max={1}
              step={0.05}
              value={weights[idx]}
              onChange={(e) => updateWeight(idx, Number(e.target.value))}
              className="mt-1.5 w-full accent-[#387BFF]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* 03. Student Expense Tracker — Live Interactive Ledger & Radial Ring */
function ExpenseTrackerVisualizer() {
  const [expenses, setExpenses] = useState([
    { id: 1, label: 'Books & Notes', category: 'Academics', amount: 850 },
    { id: 2, label: 'Campus Mess', category: 'Meals', amount: 1100 },
    { id: 3, label: 'Metro Pass', category: 'Transit', amount: 600 },
    { id: 4, label: 'Data & Print', category: 'Utilities', amount: 450 },
  ]);
  const [selectedCat, setSelectedCat] = useState<string>('Academics');

  const categories = [
    { name: 'Academics', color: '#387BFF' },
    { name: 'Meals', color: '#69DFFF' },
    { name: 'Transit', color: '#D9A65B' },
    { name: 'Utilities', color: '#B8C1CC' },
  ];

  const totals = useMemo(() => {
    const sum = expenses.reduce((acc, item) => acc + item.amount, 0) || 1;
    return categories.map((cat) => {
      const catSum = expenses
        .filter((e) => e.category === cat.name)
        .reduce((acc, item) => acc + item.amount, 0);
      return {
        ...cat,
        amount: catSum,
        pct: Math.round((catSum / sum) * 100),
      };
    });
  }, [expenses]);

  const totalAmount = expenses.reduce((acc, e) => acc + e.amount, 0);

  const logSampleExpense = () => {
    setExpenses((prev) => [
      ...prev,
      {
        id: Date.now(),
        label: `${selectedCat} Entry`,
        category: selectedCat,
        amount: 250,
      },
    ]);
  };

  // Compute SVG radial segments
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let runningOffset = 0;

  return (
    <div className="flex flex-col justify-between rounded-lg border border-[#B8C1CC]/15 bg-[#101318] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8C1CC]/12 pb-3 font-mono-tabular text-[11px] text-[#858F9C]">
        <span>Interactive Ledger Allocation</span>
        <span className="text-[#F4F6F8]">Total: ₹{totalAmount.toLocaleString('en-IN')}</span>
      </div>

      <div className="my-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
        {/* Radial Distribution Donut SVG */}
        <div className="flex items-center justify-center sm:col-span-5">
          <svg viewBox="0 0 140 140" className="h-36 w-36" aria-label="Expense category radial chart">
            <circle cx="70" cy="70" r={radius} fill="none" stroke="#1C222B" strokeWidth="14" />
            {totals.map((seg) => {
              const segLen = (seg.amount / (totalAmount || 1)) * circumference;
              const offset = runningOffset;
              runningOffset += segLen;
              return (
                <circle
                  key={seg.name}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={selectedCat === seg.name ? 16 : 13}
                  strokeDasharray={`${segLen} ${circumference}`}
                  strokeDashoffset={-offset}
                  transform="rotate(-90 70 70)"
                  className="transition-all duration-300"
                />
              );
            })}
            <text
              x="70"
              y="67"
              textAnchor="middle"
              className="fill-[#F4F6F8] font-mono text-[13px] font-bold"
            >
              ₹{totalAmount}
            </text>
            <text
              x="70"
              y="83"
              textAnchor="middle"
              className="fill-[#858F9C] font-mono text-[9px]"
            >
              {expenses.length} ITEMS
            </text>
          </svg>
        </div>

        {/* Category Bars */}
        <div className="space-y-2.5 sm:col-span-7">
          {totals.map((cat) => {
            const active = selectedCat === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCat(cat.name)}
                className={`block w-full rounded-md border p-2.5 text-left transition-colors ${
                  active
                    ? 'border-[#387BFF] bg-[#1C222B]'
                    : 'border-[#B8C1CC]/10 bg-[#080A0E] hover:border-[#B8C1CC]/30'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#F4F6F8]">{cat.name}</span>
                  <span className="font-mono-tabular text-[#B8C1CC]">
                    ₹{cat.amount} · {cat.pct}%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1C222B]">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#B8C1CC]/12 pt-3">
        <span className="font-mono-tabular text-xs text-[#69DFFF]">Selected: {selectedCat}</span>
        <button
          type="button"
          onClick={logSampleExpense}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded bg-[#387BFF] px-3 py-1 font-mono-tabular text-xs font-medium text-[#F4F6F8] transition-colors hover:bg-[#2968E6]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add +₹250 to {selectedCat}</span>
        </button>
      </div>
    </div>
  );
}

/* 04. TaskFlow Web App — Live Interactive Priority Queue Sandbox */
function TaskFlowVisualizer() {
  const [filter, setFilter] = useState<'All' | 'High' | 'Medium'>('All');
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Implement priority filter state', priority: 'High' as const, done: true },
    { id: 2, title: 'Bind LocalStorage persistence hook', priority: 'High' as const, done: false },
    { id: 3, title: 'Refine responsive task cards', priority: 'Medium' as const, done: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const addSampleTask = () => {
    setTasks((prev) => [
      ...prev.slice(-3),
      {
        id: Date.now(),
        title: `New sprint task #${prev.length + 1}`,
        priority: 'High',
        done: false,
      },
    ]);
  };

  const visibleTasks = tasks.filter((t) => filter === 'All' || t.priority === filter);

  return (
    <div className="flex flex-col justify-between rounded-lg border border-[#B8C1CC]/15 bg-[#101318] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8C1CC]/12 pb-3">
        <span className="font-mono-tabular text-[11px] text-[#858F9C]">
          Interactive TaskFlow Queue
        </span>
        <div className="flex items-center gap-1 rounded bg-[#080A0E] p-1">
          {(['All', 'High', 'Medium'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded px-2.5 py-1 font-mono-tabular text-[11px] transition-colors ${
                filter === f ? 'bg-[#387BFF] text-[#F4F6F8]' : 'text-[#858F9C] hover:text-[#F4F6F8]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="my-4 space-y-2.5">
        {visibleTasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => toggleTask(task.id)}
            className="flex w-full items-center justify-between gap-3 rounded-md border border-[#B8C1CC]/12 bg-[#080A0E] px-3.5 py-2.5 text-left transition-colors hover:border-[#387BFF]/60"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                  task.done
                    ? 'border-[#387BFF] bg-[#387BFF] text-white'
                    : 'border-[#858F9C]/50'
                }`}
              >
                {task.done && <Check className="h-3 w-3" />}
              </span>
              <span
                className={`truncate text-xs ${
                  task.done ? 'line-through text-[#858F9C]' : 'text-[#F4F6F8]'
                }`}
              >
                {task.title}
              </span>
            </div>
            <span
              className={`font-mono-tabular text-[11px] shrink-0 ${
                task.priority === 'High' ? 'text-[#D9A65B]' : 'text-[#69DFFF]'
              }`}
            >
              {task.priority}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#B8C1CC]/12 pt-3 font-mono-tabular text-xs">
        <span className="text-[#858F9C]">
          Persisted Keys: {tasks.filter((t) => t.done).length}/{tasks.length} Complete
        </span>
        <button
          type="button"
          onClick={addSampleTask}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-[#B8C1CC]/20 bg-[#1C222B] px-3 py-1 text-xs text-[#F4F6F8] hover:border-[#387BFF]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Push Task</span>
        </button>
      </div>
    </div>
  );
}

/* 05. Vehicle Service Management System — Interactive Relational SQL & Schema Tracer */
function VehicleDbmsVisualizer() {
  const [selectedQuery, setSelectedQuery] = useState<'join' | 'customers' | 'pending'>('join');

  const queries = {
    join: {
      label: 'Join Service History',
      tables: ['vehicles', 'services'] as string[],
      sql: 'SELECT v.registration_no, s.service_type, s.status FROM VEHICLES v JOIN SERVICE_RECORDS s ON v.vehicle_id = s.vehicle_id;',
    },
    customers: {
      label: 'Customer Fleet Lookup',
      tables: ['customers', 'vehicles'] as string[],
      sql: 'SELECT c.full_name, v.registration_no, v.model_year FROM CUSTOMERS c INNER JOIN VEHICLES v ON c.customer_id = v.customer_id;',
    },
    pending: {
      label: 'Pending Workshop Queue',
      tables: ['services'] as string[],
      sql: "SELECT service_id, vehicle_id, service_date FROM SERVICE_RECORDS WHERE status = 'PENDING' ORDER BY service_date ASC;",
    },
  };

  const tables = [
    {
      id: 'customers',
      name: 'CUSTOMERS',
      pk: 'customer_id (PK)',
      fields: ['full_name', 'phone_number', 'email_address'],
    },
    {
      id: 'vehicles',
      name: 'VEHICLES',
      pk: 'vehicle_id (PK)',
      fields: ['customer_id (FK)', 'registration_no', 'model_year'],
    },
    {
      id: 'services',
      name: 'SERVICE_RECORDS',
      pk: 'service_id (PK)',
      fields: ['vehicle_id (FK)', 'service_type', 'status'],
    },
  ];

  const activeQ = queries[selectedQuery];

  return (
    <div className="flex flex-col justify-between rounded-lg border border-[#B8C1CC]/15 bg-[#101318] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8C1CC]/12 pb-3">
        <span className="font-mono-tabular text-[11px] text-[#858F9C]">
          MySQL Relational Schema Tracer
        </span>
        <div className="flex flex-wrap items-center gap-1">
          {(Object.keys(queries) as Array<keyof typeof queries>).map((qKey) => (
            <button
              key={qKey}
              type="button"
              onClick={() => setSelectedQuery(qKey)}
              className={`rounded px-2.5 py-1 font-mono-tabular text-[11px] transition-colors ${
                selectedQuery === qKey
                  ? 'bg-[#387BFF] text-[#F4F6F8]'
                  : 'bg-[#080A0E] text-[#858F9C] hover:text-[#F4F6F8]'
              }`}
            >
              {queries[qKey].label}
            </button>
          ))}
        </div>
      </div>

      <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {tables.map((tbl) => {
          const highlighted = activeQ.tables.includes(tbl.id);
          return (
            <div
              key={tbl.id}
              className={`flex flex-col rounded-md border p-3 transition-colors ${
                highlighted
                  ? 'border-[#387BFF] bg-[#1C222B]'
                  : 'border-[#B8C1CC]/10 bg-[#080A0E] opacity-70'
              }`}
            >
              <div className="border-b border-[#B8C1CC]/12 pb-1.5 font-mono-tabular text-xs font-semibold text-[#F4F6F8]">
                {tbl.name}
              </div>
              <div className="mt-2 font-mono-tabular text-[11px] text-[#D9A65B]">{tbl.pk}</div>
              <ul className="mt-1 space-y-0.5 font-mono-tabular text-[11px] text-[#B8C1CC]">
                {tbl.fields.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="break-words overflow-x-auto rounded border border-[#B8C1CC]/10 bg-[#080A0E] p-3 font-mono-tabular text-[11px] leading-relaxed text-[#69DFFF]">
        {activeQ.sql}
      </div>
    </div>
  );
}
