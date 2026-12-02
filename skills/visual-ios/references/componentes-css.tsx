/**
 * visual-ios — componentes React com CSS puro (use com tokens.css + componentes.css).
 * Sem Tailwind e sem dependências além de React. Em Next.js/React Router troque <a> pelo Link do framework.
 */
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { createPortal } from "react-dom";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function Card({ className, ...rest }: ComponentProps<"section">) {
  return <section className={cx("ios-card", className)} {...rest} />;
}

export function BigNumber({ label, value, hint, tone }: { label: string; value: ReactNode; hint?: ReactNode; tone?: "good" | "bad" }) {
  return (
    <Card>
      <p className="ios-caption">{label}</p>
      <p className="ios-big-number" style={{ color: tone ? `var(--${tone})` : undefined }}>
        {value}
      </p>
      {hint && <p className="ios-hint">{hint}</p>}
    </Card>
  );
}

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
      <div aria-hidden className="glass ios-compact-bar" data-visible={compact}>
        {title}
      </div>
      <h1 ref={ref} className="ios-large-title">
        {title}
      </h1>
    </>
  );
}

export function Button({ variant = "primary", className, ...rest }: ComponentProps<"button"> & { variant?: "primary" | "tinted" | "destructive" }) {
  return <button className={cx("press ios-btn", `ios-btn--${variant}`, className)} {...rest} />;
}

export function IconButton({ label, className, ...rest }: ComponentProps<"button"> & { label: string }) {
  return <button aria-label={label} className={cx("press ios-icon-btn", className)} {...rest} />;
}

export function Field({ label, className, ...rest }: ComponentProps<"input"> & { label: string }) {
  return (
    <label style={{ display: "block" }}>
      <span className="ios-label">{label}</span>
      <input className={cx("ios-field", className)} {...rest} />
    </label>
  );
}

export function Segmented<T extends string>({ options, value, onChange, label }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="ios-segmented">
      {options.map((o) => (
        <button key={o.value} type="button" role="tab" aria-selected={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function GroupedList({ items }: { items: { href: string; label: string; icon?: ReactNode; tint?: string; detail?: ReactNode }[] }) {
  return (
    <ul className="ios-list">
      {items.map((i) => (
        <li key={i.href}>
          <a href={i.href}>
            {i.icon && (
              <span className="ios-list__icon" style={{ background: i.tint ?? "#8e8e93" }}>
                {i.icon}
              </span>
            )}
            <span className="ios-list__row">
              {i.label}
              <span style={{ color: "var(--muted)", fontSize: 15 }}>
                {i.detail} <span aria-hidden>›</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "good" | "warn" | "bad"; children: ReactNode }) {
  return <span className={cx("ios-badge", tone !== "neutral" && `ios-badge--${tone}`)}>{children}</span>;
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.max(0, Math.min(1, value));
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct * 100)} className="ios-progress">
      <div style={{ width: `${pct * 100}%` }} />
    </div>
  );
}

export function Skeleton() {
  return (
    <div role="status" aria-label="Carregando" style={{ display: "grid", gap: 16 }}>
      <div className="ios-skeleton" style={{ height: 32, width: 192 }} />
      <div className="ios-skeleton" style={{ height: 80 }} />
      <div className="ios-skeleton" style={{ height: 256 }} />
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="ios-empty">{children}</p>;
}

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
    <>
      <div className="ios-sheet-backdrop" onClick={onClose} aria-hidden />
      <div role="dialog" aria-modal="true" aria-label={title} className="ios-sheet" style={drag ? { transform: `translateY(${drag}px)` } : undefined}>
        <div
          style={{ position: "sticky", top: 0, zIndex: 1, touchAction: "none" }}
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
          <div className="ios-sheet__grabber" aria-hidden />
          <div className="ios-sheet__header">
            <button type="button" onClick={onClose} className="ios-sheet__cancel">
              Cancelar
            </button>
            <h2>{title}</h2>
            <div className="ios-sheet__action">{action}</div>
          </div>
        </div>
        <div className="ios-sheet__body">{children}</div>
      </div>
    </>,
    document.body,
  );
}

export type NavItem = { href: string; label: string; icon: ReactNode };

export function AppShell({ items, tabs, current, action, title, children }: { items: NavItem[]; tabs: NavItem[]; current: string; action?: { href: string; label: string; icon: ReactNode }; title: string; children: ReactNode }) {
  const isActive = (href: string) => (href === "/" ? current === "/" : current.startsWith(href));
  return (
    <div className="ios-shell">
      <aside className="ios-sidebar">
        <div className="glass">
          <p style={{ margin: "4px 8px", fontSize: 15, fontWeight: 600 }}>{title}</p>
          {action && (
            <a href={action.href} className="press ios-btn ios-btn--primary" style={{ display: "flex", justifyContent: "center", gap: 6, margin: "12px 0 16px", padding: "8px 16px", fontSize: 14 }}>
              {action.icon} {action.label}
            </a>
          )}
          <nav aria-label="Principal">
            {items.map((i) => (
              <a key={i.href} href={i.href} aria-current={isActive(i.href) ? "page" : undefined}>
                <span style={{ color: "var(--accent)" }}>{i.icon}</span> {i.label}
              </a>
            ))}
          </nav>
        </div>
      </aside>
      <main className="ios-page" style={{ flex: 1, minWidth: 0 }}>
        {children}
      </main>
      <div className="ios-tabbar-wrap">
        <nav aria-label="Principal" className="glass ios-tabbar">
          {tabs.map((t) => (
            <a key={t.href} href={t.href} aria-current={isActive(t.href) ? "page" : undefined}>
              {t.icon}
              {t.label}
            </a>
          ))}
        </nav>
        {action && (
          <a href={action.href} aria-label={action.label} className="press ios-fab">
            {action.icon}
          </a>
        )}
      </div>
    </div>
  );
}
