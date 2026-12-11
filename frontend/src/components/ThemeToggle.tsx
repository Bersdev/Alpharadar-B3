"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Tema = "light" | "dark";
const CHAVE = "aguiainvest-tema";

function assinar(aviso: () => void) {
  window.addEventListener("aguiainvest-tema", aviso);
  return () => window.removeEventListener("aguiainvest-tema", aviso);
}
const lerTema = (): Tema => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function definirTema(t: Tema) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem(CHAVE, t);
  } catch {
    /* armazenamento bloqueado: o tema vale só nesta visita */
  }
  window.dispatchEvent(new Event("aguiainvest-tema"));
}

/** Botão único (sol/lua) para a barra superior: alterna o tema sem depender do menu lateral. */
export function ThemeToggleCompacto() {
  const tema = useSyncExternalStore(assinar, lerTema, () => "light" as Tema);
  const proximo: Tema = tema === "dark" ? "light" : "dark";
  const rotulo = proximo === "dark" ? "Ativar tema escuro OLED" : "Ativar tema claro";
  return (
    <button
      type="button"
      onClick={() => definirTema(proximo)}
      aria-label={rotulo}
      title={rotulo}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-raised text-muted hover:text-text"
    >
      {tema === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}

/** Seletor claro/escuro. O tema escuro é OLED (preto absoluto). A escolha fica salva no navegador. */
export function ThemeToggle() {
  const tema = useSyncExternalStore(assinar, lerTema, () => "light" as Tema);
  const botao = (t: Tema, rotulo: string, icone: React.ReactNode) => (
    <button
      type="button"
      onClick={() => definirTema(t)}
      aria-pressed={tema === t}
      aria-label={rotulo}
      title={rotulo}
      className={`grid h-7 w-8 place-items-center rounded-lg transition-colors ${
        tema === t ? "bg-surface text-text shadow-[var(--shadow)] ring-1 ring-line" : "text-muted hover:text-text"
      }`}
    >
      {icone}
    </button>
  );
  return (
    <div className="flex items-center justify-between rounded-xl px-3 py-1.5 text-[14px] text-muted">
      <span className="flex items-center gap-3">
        <Sun size={16} strokeWidth={1.8} /> Tema
      </span>
      <div className="flex gap-0.5 rounded-xl bg-raised p-0.5" role="group" aria-label="Tema do site">
        {botao("light", "Tema claro", <Sun size={14} />)}
        {botao("dark", "Tema escuro OLED", <Moon size={14} />)}
      </div>
    </div>
  );
}
