"use client";

import { useEffect, useState, useCallback } from "react";
import { useApp } from "./providers";
import { Icon } from "./icon";
import { Reveal } from "./reveal";
import { ui } from "@/lib/i18n";
import { formatNumber } from "@/lib/format";

interface Entry {
  id: number;
  name: string;
  message: string;
  createdAt: string;
}

export function Guestbook() {
  const { t, lang } = useApp();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/guestbook", { cache: "no-store" });
      const data = await res.json();
      if (data.ok) setEntries(data.entries);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      const data = await res.json();
      if (data.ok) {
        setName("");
        setMessage("");
        setStatus("done");
        await load();
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("idle");
      }
    } catch {
      setStatus("idle");
    }
  };

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 items-start">
          <Reveal>
            <div className="rounded-3xl border bg-card p-7 md:p-9">
              <div className="inline-flex items-center gap-2 text-accent mb-3">
                <Icon name="Quote" className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-widest">{t(ui.guest_title)}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight">{t(ui.guest_sub)}</h2>
              <form onSubmit={submit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-1.5">{t(ui.guest_name)}</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={60}
                    required
                    className="w-full rounded-xl border bg-bg px-4 py-3 outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">{t(ui.guest_msg)}</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={500}
                    required
                    rows={4}
                    className="w-full rounded-xl border bg-bg px-4 py-3 outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-green to-firouzeh px-6 py-3 text-white font-bold shadow-lg shadow-green/25 hover:-translate-y-0.5 transition-all disabled:opacity-60"
                >
                  <Icon name="Send" className="w-4 h-4" />
                  {status === "sending" ? t(ui.sending) : t(ui.guest_send)}
                </button>
                {status === "done" ? (
                  <p className="text-sm font-semibold text-accent">{t(ui.guest_thanks)}</p>
                ) : null}
              </form>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-fg-soft mb-4">{t(ui.guest_recent)}</h3>
              {entries.length === 0 ? (
                <p className="text-sm text-fg-soft rounded-2xl border border-dashed p-8 text-center">{t(ui.guest_empty)}</p>
              ) : (
                <ul className="space-y-3 max-h-[26rem] overflow-y-auto pe-1 no-scrollbar">
                  {entries.map((entry) => (
                    <li key={entry.id} className="rounded-2xl border bg-card p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm">{entry.name}</span>
                        <span className="num text-xs text-fg-soft">
                          {formatNumber(new Date(entry.createdAt).getFullYear(), lang)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-fg-soft leading-relaxed">{entry.message}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
