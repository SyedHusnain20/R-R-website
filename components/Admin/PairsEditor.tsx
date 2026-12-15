"use client";

import { useRef, useState } from "react";
import { parsePairs, serializePairs } from "@/lib/pairs";
import { inputClass, smallButton } from "./styles";

type Row = { id: number; a: string; b: string };

/**
 * Add / remove / reorder rows for "first | second" lists (workflow steps,
 * metrics). The rows are written into one hidden field in the same
 * one-pair-per-line format the database schema already expects.
 */
export default function PairsEditor({
  name,
  label,
  first,
  second,
  addLabel,
  longSecond = false,
  defaultValue,
}: {
  name: string;
  label: string;
  first: string;
  second: string;
  addLabel: string;
  longSecond?: boolean;
  defaultValue: string;
}) {
  const nextId = useRef(0);
  const [rows, setRows] = useState<Row[]>(() => parsePairs(defaultValue).map((p) => ({ ...p, id: nextId.current++ })));

  const change = (id: number, patch: Partial<Row>) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const remove = (id: number) => setRows((all) => all.filter((r) => r.id !== id));
  const move = (index: number, step: -1 | 1) =>
    setRows((all) => {
      const to = index + step;
      if (to < 0 || to >= all.length) return all;
      const copy = [...all];
      [copy[index], copy[to]] = [copy[to], copy[index]];
      return copy;
    });
  const add = () => setRows((all) => [...all, { id: nextId.current++, a: "", b: "" }]);

  return (
    <fieldset>
      <legend className="text-sm">{label}</legend>
      <input type="hidden" name={name} value={serializePairs(rows)} />

      {rows.length === 0 && <p className="text-sm text-on-surface-variant mt-2">None yet.</p>}
      <ol className="flex flex-col gap-3 mt-2">
        {rows.map((row, i) => (
          <li key={row.id} className="border border-outline-variant rounded-sm p-3 bg-surface-container-lowest">
            <div className="grid gap-2 sm:grid-cols-[1fr_2fr]">
              <input
                value={row.a}
                onChange={(e) => change(row.id, { a: e.target.value })}
                aria-label={`${first} ${i + 1}`}
                placeholder={first}
                className={`${inputClass} mt-0`}
              />
              {longSecond ? (
                <textarea
                  value={row.b}
                  onChange={(e) => change(row.id, { b: e.target.value })}
                  aria-label={`${second} ${i + 1}`}
                  placeholder={second}
                  rows={2}
                  className={`${inputClass} mt-0`}
                />
              ) : (
                <input
                  value={row.b}
                  onChange={(e) => change(row.id, { b: e.target.value })}
                  aria-label={`${second} ${i + 1}`}
                  placeholder={second}
                  className={`${inputClass} mt-0`}
                />
              )}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${first.toLowerCase()} ${i + 1} up`} className={smallButton}>↑</button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === rows.length - 1} aria-label={`Move ${first.toLowerCase()} ${i + 1} down`} className={smallButton}>↓</button>
              <button type="button" onClick={() => remove(row.id)} aria-label={`Remove ${first.toLowerCase()} ${i + 1}`} className={`${smallButton} text-secondary`}>Remove</button>
            </div>
          </li>
        ))}
      </ol>

      <button type="button" onClick={add} className={`${smallButton} mt-3`}>{addLabel}</button>
    </fieldset>
  );
}
