// قائمة ترتيب مخصصة بدل <select> الافتراضي: زر أنيق + قائمة منسدلة بلوحة المفاتيح.
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { L, SORT_OPTIONS } from "./catalogConfig";

export default function SortMenu({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrapRef = useRef(null);
  const btnRef = useRef(null);
  const listRef = useRef(null);
  const current = SORT_OPTIONS.find((o) => o.id === value) ?? SORT_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      setActive(Math.max(0, SORT_OPTIONS.findIndex((o) => o.id === current.id)));
      requestAnimationFrame(() => listRef.current?.focus());
    }
  }, [open, current.id]);

  const choose = (id) => {
    onChange(id);
    setOpen(false);
    btnRef.current?.focus();
  };

  const onListKey = (e) => {
    if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(SORT_OPTIONS.length - 1, i + 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(0, i - 1)); }
    if (e.key === "Home") { e.preventDefault(); setActive(0); }
    if (e.key === "End") { e.preventDefault(); setActive(SORT_OPTIONS.length - 1); }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (active >= 0) choose(SORT_OPTIONS[active].id); }
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${L.sort}: ${current.label}`}
        className="flex h-11 items-center gap-2 rounded-full border border-[#F3D5DD] bg-white px-4 text-sm text-[#4A2C3A] outline-none transition hover:border-[#C2557A] focus-visible:ring-2 focus-visible:ring-[#C2557A]/40 md:h-10"
      >
        <span className="whitespace-nowrap">{current.label}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-[#8C6F7B] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <ul
          ref={listRef}
          role="listbox"
          tabIndex={-1}
          aria-label={L.sort}
          aria-activedescendant={active >= 0 ? `sort-opt-${SORT_OPTIONS[active].id}` : undefined}
          onKeyDown={onListKey}
          className="absolute end-0 z-40 mt-2 w-56 overflow-hidden rounded-2xl border border-[#F3D5DD] bg-white p-1.5 shadow-xl shadow-[#4A2C3A]/10 outline-none"
        >
          {SORT_OPTIONS.map((o, i) => {
            const selected = o.id === current.id;
            return (
              <li
                key={o.id}
                id={`sort-opt-${o.id}`}
                role="option"
                aria-selected={selected}
                onClick={() => choose(o.id)}
                onMouseEnter={() => setActive(i)}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm transition ${i === active ? "bg-[#FBE4EA]" : ""} ${selected ? "font-bold text-[#C2557A]" : "text-[#4A2C3A]"}`}
              >
                {o.label}
                {selected && <Check className="h-4 w-4" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
