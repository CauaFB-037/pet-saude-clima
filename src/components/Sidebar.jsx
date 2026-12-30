import BrandLogo from "./BrandLogo";

import {
  LayoutDashboard,
  MapPin,
  CloudSun,
  HeartPulse,
  Database,
  Bell,
  FileBarChart2,
  BookOpen,
  X,
  ChevronDown,
} from "lucide-react";

function Sidebar({
  activeNav,
  setActiveNav,
  mobileNavOpen,
  setMobileNavOpen,
  selectedMacro,
  setSelectedMacro,
}) {
  const navGroups = [
    {
      label: "MONITORAMENTO",
      items: [
        { name: "Visão geral", icon: LayoutDashboard },
        { name: "Risco por região", icon: MapPin },
        { name: "Análise climática", icon: CloudSun },
        { name: "Saúde animal", icon: HeartPulse },
      ],
    },
    {
      label: "DADOS E RECURSOS",
      items: [
        { name: "Histórico de dados", icon: Database },
        { name: "Alertas", icon: Bell, badge: "12" },
        { name: "Relatórios", icon: FileBarChart2 },
        { name: "Metodologia", icon: BookOpen },
      ],
    },
  ];

  return (
          <aside
        className={`fixed lg:sticky top-0 left-0 z-40 min-h-screen w-[250px] shrink-0 bg-light-sidebar dark:bg-dark-sidebar border-r border-light-outline dark:border-dark-outline flex flex-col justify-between transition-transform duration-surface-enter lg:translate-x-0 ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Navegação principal"
      >
        <div className="p-4 space-y-5">
          {/* Topo: Marca + botão fechar mobile */}
          <div className="flex items-center justify-between">
            <BrandLogo />
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              className="lg:hidden p-1.5 rounded text-light-muted-text dark:text-dark-muted-text hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
              aria-label="Fechar menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Seletor de território monitorado */}
          <div>
            <label
              htmlFor="macro-select"
              className="block font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text mb-1.5"
            >
              Território monitorado
            </label>
            <div className="relative">
              <select
                id="macro-select"
                value={selectedMacro}
                onChange={(e) => setSelectedMacro(e.target.value)}
                className="w-full appearance-none rounded bg-light-surface-variant dark:bg-dark-surface border border-light-outline dark:border-dark-outline px-3 py-2 pr-8 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
              >
                <option>Todas as regiões</option>
                <option>Centro-Oeste</option>
                <option>Sudeste</option>
                <option>Nordeste</option>
                <option>Sul</option>
              </select>
              <ChevronDown className="w-4 h-4 text-light-muted-text dark:text-dark-muted-text absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Grupos de navegação */}
          <nav className="space-y-5">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p
                  data-design-text-token="label-sm"
                  className="font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text px-2.5 mb-1.5"
                >
                  {group.label}
                </p>
                <ul className="space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeNav === item.name;
                    return (
                      <li key={item.name}>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveNav(item.name);
                            setMobileNavOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded font-body text-body-sm transition-colors duration-state-change ${
                            isActive
                              ? "bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary font-semibold"
                              : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-variant dark:hover:bg-dark-surface hover:text-light-on-surface dark:hover:text-dark-on-surface"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item.name}</span>
                          </span>
                          {item.badge && (
                            <span className="px-1.5 py-0.5 rounded-sm text-[11px] font-semibold tabular-nums bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Rodapé da Sidebar */}
        <div className="p-4 border-t border-light-outline dark:border-dark-outline">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full bg-light-success dark:bg-dark-success"
                aria-hidden="true"
              />
              <span
                data-design-text-token="body-sm"
                className="font-body text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Monitoramento ativo
              </span>
            </div>
            <span
              data-design-text-token="mono-sm"
              className="font-mono text-mono-sm text-light-muted-text dark:text-dark-muted-text"
            >
              v2.4.1
            </span>
          </div>
        </div>
      </aside>
  );
}

export default Sidebar;