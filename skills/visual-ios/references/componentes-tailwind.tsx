/**
 * visual-ios — componentes React + Tailwind (v4; no v3 troque bg-accent/12 por bg-accent/10).
 * Sem dependências além de React. Ícones: passe qualquer componente (ex.: lucide-react).
 * Em Next.js/React Router, troque <a> pelo Link do framework e passe `current` com a rota atual.
 * Copie só o que for usar.
 */
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { createPortal } from "react-dom";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/* ---------- Superfícies e texto ---------- */

export function Card({ className, ...rest }: ComponentProps<"section">) {
  return <section className={cx("rounded-[22px] bg-surface p-4", className)} {...rest} />;
}

/** Número de destaque (saldo, total, contagem) com legenda e dica. */
export function BigNumber({ label, value, hint, tone }: { label: string; value: ReactNode; hint?: ReactNode; tone?: "good" | "bad" }) {
  return (
    <Card>
      <p className="text-[13px] font-semibold text-ink-2">{label}</p>
      <p className={cx("tabular mt-1 font-rounded text-[22px] font-bold tracking-tight sm:text-[26px]", tone === "good" && "text-good", tone === "bad" && "text-bad")}>
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </Card>
  );
}

/** Título grande; ao rolar, vira uma barra de vidro com o título pequeno (só no celular). */
export function LargeTitle({ title }: { title: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setCompact(!e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <div
        aria-hidden
        className={cx(
          "glass fixed inset-x-0 top-0 z-30 flex items-end justify-center rounded-none border-x-0 border-t-0 pb-3 pt-[calc(env(safe-area-inset-top)+12px)] text-[17px] font-semibold shadow-none transition-opacity duration-200 md:hidden",
          compact ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        {title}
      </div>
      <h1 ref={ref} className="mb-5 text-[34px] font-bold leading-[1.15] tracking-[-0.025em] md:text-[28px]">
        {title}
      </h1>
    </>
  );
}

/* ---------- Ações e campos ---------- */

export function Button({ variant = "primary", className, ...rest }: ComponentProps<"button"> & { variant?: "primary" | "tinted" | "destructive" }) {
  return (
    <button
      className={cx(
        "press rounded-full px-5 py-3 font-semibold disabled:opacity-40",
        variant === "primary" && "bg-accent-fill text-accent-ink",
        variant === "tinted" && "bg-accent/12 text-accent",
        variant === "destructive" && "text-bad",
        className,
      )}
      {...rest}
    />
  );
}

export function IconButton({ label, children, className, ...rest }: ComponentProps<"button"> & { label: string }) {
  return (
    <button aria-label={label} className={cx("press grid size-9 place-items-center rounded-full bg-fill text-accent", className)} {...rest}>
      {children}
    </button>
  );
}

export function Field({ label, className, ...rest }: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 ml-1 block text-[13px] font-semibold text-ink-2">{label}</span>
      <input className={cx("w-full rounded-xl bg-fill px-4 py-3 text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-accent/40", className)} {...rest} />
    </label>
  );
}

/** Seletor segmentado (ex.: Dia / Semana / Mês). */
export function Segmented<T extends string>({ options, value, onChange, label }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-full bg-fill p-[3px]">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={o.value === value}
          onClick={() => onChange(o.value)}
          className={cx(
            "rounded-full px-4 py-1.5 text-[14px] font-medium text-ink transition-colors",
            o.value === value && "bg-selected font-semibold shadow-[0_3px_8px_rgb(0_0_0/0.12),0_1px_1px_rgb(0_0_0/0.04)]",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Listas e estados ---------- */

/** Lista agrupada estilo Ajustes: ícone em quadradinho colorido, separadores, seta à direita. */
export function GroupedList({ items }: { items: { href: string; label: string; icon?: ReactNode; tint?: string; detail?: ReactNode }[] }) {
  return (
    <ul className="overflow-hidden rounded-[22px] bg-surface [&>li:last-child>a>span:last-child]:border-b-0">
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href} className="flex items-center gap-3 pl-4 active:bg-fill">
            {i.icon && (
              <span className="grid size-[30px] shrink-0 place-items-center rounded-[8px] text-white" style={{ background: i.tint ?? "#8e8e93" }}>
                {i.icon}
              </span>
            )}
            <span className="flex min-h-[48px] flex-1 items-center justify-between gap-2 border-b border-line pr-4 text-[17px]">
              {i.label}
              <span className="flex items-center gap-1 text-[15px] text-muted">
                {i.detail}
                <span aria-hidden>›</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "good" | "warn" | "bad"; children: ReactNode }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[12px] font-semibold",
        tone === "neutral" && "bg-fill text-ink-2",
        tone === "good" && "bg-good-bg text-good",
        tone === "warn" && "bg-warn-bg text-warn",
        tone === "bad" && "bg-bad-bg text-bad",
      )}
    >
      {children}
    </span>
  );
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.max(0, Math.min(1, value));
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct * 100)} className="h-1.5 overflow-hidden rounded-full bg-fill">
      <div className="h-full rounded-full bg-accent-fill" style={{ width: `${pct * 100}%` }} />
    </div>
  );
}

export function Skeleton() {
  return (
    <div role="status" aria-label="Carregando" className="animate-pulse space-y-4 motion-reduce:animate-none">
      <div className="h-8 w-48 rounded-lg bg-surface-2" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-20 rounded-xl bg-surface-2" />
        ))}
      </div>
      <div className="h-64 rounded-xl bg-surface-2" />
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="rounded-[22px] bg-surface px-4 py-8 text-center text-[15px] text-muted">{children}</p>;
}

/* ---------- Sheet (no lugar de modal) ---------- */

/** Sobe de baixo no celular (arrastar para baixo fecha); janela centralizada no computador. */
export function Sheet({ open, onClose, title, action, children }: { open: boolean; onClose: () => void; title: string; action?: ReactNode; children: ReactNode }) {
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);
  if (!open || typeof document === "undefined") return null;
  return createPortal(
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 animate-[fade-in_0.2s_ease] bg-black/35" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{ transform: drag ? `translateY(${drag}px)` : undefined }}
        className="absolute inset-x-2 bottom-2 max-h-[88dvh] animate-[sheet-in_0.35s_cubic-bezier(0.32,0.72,0,1)] overflow-y-auto rounded-[34px] bg-surface pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[440px] md:-translate-x-1/2 md:-translate-y-1/2 md:animate-[fade-in_0.2s_ease] md:rounded-[24px] md:pb-4"
      >
        <div
          className="sticky top-0 z-10 touch-none bg-surface/90 px-4 pt-2 backdrop-blur"
          onPointerDown={(e) => {
            start.current = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => start.current !== null && setDrag(Math.max(0, e.clientY - start.current))}
          onPointerUp={() => {
            if (drag > 90) onClose();
            setDrag(0);
            start.current = null;
          }}
        >
          <div className="mx-auto h-[5px] w-9 rounded-full bg-muted/40 md:hidden" aria-hidden />
          <div className="grid grid-cols-[1fr_auto_1fr] items-center py-2.5">
            <button type="button" onClick={onClose} className="justify-self-start text-[17px] text-accent">
              Cancelar
            </button>
            <h2 className="text-[17px] font-semibold">{title}</h2>
            <div className="justify-self-end">{action}</div>
          </div>
        </div>
        <div className="px-4">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/* ---------- Navegação ---------- */

export type NavItem = { href: string; label: string; icon: ReactNode };

/** Moldura do app: barra lateral de vidro no computador e barra de abas flutuante no celular. */
export function AppShell({ items, tabs, current, action, title, children }: { items: NavItem[]; tabs: NavItem[]; current: string; action?: { href: string; label: string; icon: ReactNode }; title: string; children: ReactNode }) {
  const isActive = (href: string) => (href === "/" ? current === "/" : current.startsWith(href));
  return (
    <div className="min-h-dvh md:flex">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 p-2 md:block">
        <div className="glass flex h-full flex-col rounded-[18px] p-3">
          <p className="px-2 pt-1 text-[15px] font-semibold">{title}</p>
          {action && (
            <a href={action.href} className="press mt-3 flex items-center justify-center gap-1.5 rounded-full bg-accent-fill px-4 py-2 text-[14px] font-semibold text-accent-ink">
              {action.icon} {action.label}
            </a>
          )}
          <nav aria-label="Principal" className="mt-4 flex-1 space-y-0.5 overflow-y-auto">
            {items.map((i) => (
              <a
                key={i.href}
                href={i.href}
                aria-current={isActive(i.href) ? "page" : undefined}
                className={cx("flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px]", isActive(i.href) ? "bg-fill font-semibold" : "hover:bg-fill/60")}
              >
                <span className="text-accent">{i.icon}</span> {i.label}
              </a>
            ))}
          </nav>
        </div>
      </aside>
      <main className="mx-auto w-full min-w-0 max-w-[1600px] flex-1 px-4 pb-32 pt-4 md:px-8 md:pb-10 md:pt-8">{children}</main>
      <div className="fixed inset-x-4 bottom-[max(0.75rem,calc(env(safe-area-inset-bottom)-0.5rem))] z-20 flex items-center gap-3 md:hidden">
        <nav aria-label="Principal" className="glass flex flex-1 items-center rounded-full p-1">
          {tabs.map((t) => (
            <a
              key={t.href}
              href={t.href}
              aria-current={isActive(t.href) ? "page" : undefined}
              className={cx("flex flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] font-medium transition-colors", isActive(t.href) ? "bg-fill text-accent" : "text-ink")}
            >
              {t.icon}
              {t.label}
            </a>
          ))}
        </nav>
        {action && (
          <a href={action.href} aria-label={action.label} className="press grid size-[58px] shrink-0 place-items-center rounded-full bg-accent-fill text-accent-ink shadow-lg">
            {action.icon}
          </a>
        )}
      </div>
    </div>
  );
}
