// Tela de exemplo usada para testar a skill: gera tw.html e plain.html (renderToStaticMarkup).
// Rodar: npx tsx exemplo/demo.tsx (precisa de react, react-dom e lucide-react instalados).
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "node:fs";
import { Home, CalendarDays, Settings, Plus, Bell } from "lucide-react";
import * as TW from "../skills/visual-ios/references/componentes-tailwind";
import * as CSS from "../skills/visual-ios/references/componentes-css";
type Lib = typeof TW;
function Page({ L }: { L: Lib }) {
  const nav = [{ href: "/", label: "Início", icon: <Home size={18} /> }, { href: "/agenda", label: "Agenda", icon: <CalendarDays size={18} /> }, { href: "/ajustes", label: "Ajustes", icon: <Settings size={18} /> }];
  return (
    <L.AppShell items={nav} tabs={nav} current="/" title="Meu App" action={{ href: "/novo", label: "Novo", icon: <Plus size={22} /> }}>
      <L.LargeTitle title="Início" />
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(2, minmax(0,1fr))" }}>
        <L.BigNumber label="Tarefas" value="12" hint="3 vencem hoje" />
        <L.BigNumber label="Concluídas" value="87%" hint="Melhor que a semana passada" tone="good" />
      </div>
      <div style={{ margin: "16px 0" }}><L.Segmented label="Período" value="semana" onChange={() => {}} options={[{ value: "dia", label: "Dia" }, { value: "semana", label: "Semana" }, { value: "mes", label: "Mês" }]} /></div>
      <L.Card>
        <p className="ios-caption">Progresso do projeto</p>
        <L.ProgressBar value={0.62} label="Progresso do projeto" />
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          <L.Badge tone="good">Em dia</L.Badge><L.Badge tone="warn">Atenção</L.Badge><L.Badge tone="bad">Atrasado</L.Badge><L.Badge>Rascunho</L.Badge>
        </div>
      </L.Card>
      <div style={{ margin: "16px 0", display: "grid", gap: 12 }}>
        <L.Field label="Nome" placeholder="Digite o nome" />
        <div style={{ display: "flex", gap: 8 }}><L.Button>Salvar</L.Button><L.Button variant="tinted">Pré-visualizar</L.Button><L.Button variant="destructive">Excluir</L.Button><L.IconButton label="Notificações"><Bell size={18} /></L.IconButton></div>
      </div>
      <L.GroupedList items={[{ href: "/a", label: "Notificações", icon: <Bell size={18} />, tint: "#ff3b30", detail: "Ativas" }, { href: "/b", label: "Ajustes", icon: <Settings size={18} />, tint: "#8e8e93" }]} />
      <div style={{ marginTop: 16 }}><L.EmptyState>Nada por aqui ainda.</L.EmptyState></div>
    </L.AppShell>
  );
}
const shell = (body: string, css: string) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Demo</title><link rel="stylesheet" href="${css}"></head><body>${body}</body></html>`;
writeFileSync("tw.html", shell(renderToStaticMarkup(<Page L={TW} />), "tw.out.css"));
writeFileSync("plain.html", shell(renderToStaticMarkup(<Page L={CSS as unknown as Lib} />), "plain.css"));
console.log("html ok");
