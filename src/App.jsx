import { useState, useEffect, useMemo } from "react";
import TerritorialRiskMap from "./components/TerritorialRiskMap";
import StatCards from "./components/StatCards";
import ChartsSection from "./components/ChartsSection";
import RegionsTable from "./components/RegionsTable";
import AlertsRecommendations from "./components/AlertsRecommendations";
import Sidebar from "./components/Sidebar";

import {
  Bell,
  Search,
  Sun,
  Moon,
  SlidersHorizontal,
  AlertTriangle,
  X,
  ChevronRight,
  ChevronDown,
  Menu,
  LogOut,
  User,
  Settings,
} from "lucide-react";
import "./App.css";
import { CLIMATE_SERIES, REGIONS_DATA, NOTIFICATIONS } from "./data/mockData";

// -------------------------------------------------------------------------
// Aplicação Principal: Pet Saúde Clima
// -------------------------------------------------------------------------
function App() {
  // Tema com persistência segura em localStorage
  const [isDark, setIsDark] = useState(() => {
    try {
      return window.localStorage.getItem("psc_theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const rootEl = document.documentElement;
    if (isDark) {
      rootEl.classList.add("dark");
    } else {
      rootEl.classList.remove("dark");
    }
    try {
      window.localStorage.setItem("psc_theme", isDark ? "dark" : "light");
    } catch {
      return;
    }
  }, [isDark]);

  // Navegação e estados interativos
  const [activeNav, setActiveNav] = useState("Visão geral");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedMacro, setSelectedMacro] = useState("Todas as regiões");
  const [period, setPeriod] = useState("7d");
  const [showBanner, setShowBanner] = useState(true);
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);
  const [speciesFilter, setSpeciesFilter] = useState("Todos os animais");

  // Menus de cabeçalho
  const [globalSearch, setGlobalSearch] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Tabela de regiões
  const [tableSearch, setTableSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("Todos");
  const [currentPage, setCurrentPage] = useState(1);
  const [showAllRegions, setShowAllRegions] = useState(false);
  const [selectedMapRegion, setSelectedMapRegion] = useState(REGIONS_DATA[0]);

  const pageSize = showAllRegions ? 10 : 5;

  const filteredRegions = useMemo(() => {
    return REGIONS_DATA.filter((reg) => {
      const matchesMacro =
        selectedMacro === "Todas as regiões" || reg.macro === selectedMacro;
      const matchesRisk =
        riskFilter === "Todos" || reg.classificacao === riskFilter;
      const q = (tableSearch || globalSearch).trim().toLowerCase();
      const matchesQuery =
        !q ||
        reg.nome.toLowerCase().includes(q) ||
        reg.macro.toLowerCase().includes(q);
      return matchesMacro && matchesRisk && matchesQuery;
    });
  }, [selectedMacro, riskFilter, tableSearch, globalSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredRegions.length / pageSize));
  const paginatedRegions = filteredRegions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const chartData = CLIMATE_SERIES[period] || CLIMATE_SERIES["7d"];
  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;



  // Cores de gráfico adaptadas ao tema
  const axisColor = isDark ? "#9AB0C4" : "#496359";
  const gridColor = isDark ? "#26384D" : "#DCE6EE";
  const riskLineColor = isDark ? "#F05B67" : "#C81E2B";
  const tempLineColor = isDark ? "#F59E0B" : "#B45309";
  const humLineColor = isDark ? "#4DB5E6" : "#1685B8";

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background transition-colors duration-state-change">
      {/* Backdrop mobile */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
        selectedMacro={selectedMacro}
        setSelectedMacro={setSelectedMacro}
      />

      {/* Área principal */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Cabeçalho superior */}
        <header className="sticky top-0 z-20 bg-light-surface dark:bg-dark-surface border-b border-light-outline dark:border-dark-outline px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
              aria-label="Abrir menu lateral"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-body-sm min-w-0"
            >
              <span className="text-light-muted-text dark:text-dark-muted-text hidden sm:inline">
                Monitoramento
              </span>
              <ChevronRight
                className="w-3.5 h-3.5 text-light-muted-text dark:text-dark-muted-text hidden sm:inline"
                aria-hidden="true"
              />
              <span
                data-design-text-token="label-lg"
                className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate"
              >
                {activeNav}
              </span>
            </nav>
          </div>

          {/* Controles à direita */}
          <div className="flex items-center gap-2.5">
            {/* Campo de pesquisa */}
            <div className="relative hidden md:block w-60 lg:w-72">
              <Search className="w-4 h-4 text-light-muted-text dark:text-dark-muted-text absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Buscar região ou alerta..."
                aria-label="Buscar região ou alerta"
                className="w-full pl-9 pr-3 py-1.5 rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted-text dark:placeholder:text-dark-muted-text focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
              />
            </div>

            {/* Notificações */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                aria-label="Notificações"
                className="relative inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors duration-state-change"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-lg p-3 z-30">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-light-outline dark:border-dark-outline">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Notificações
                    </span>
                    <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                      {unreadCount} novas
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {NOTIFICATIONS.map((n) => (
                      <li
                        key={n.id}
                        className="p-2 rounded hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
                      >
                        <p className="font-body text-body-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                          {n.title}
                        </p>
                        <p className="font-body text-[12px] text-light-muted-text dark:text-dark-muted-text mt-0.5">
                          {n.time}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Botão de alternância de tema (Sol / Lua) */}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={
                isDark
                  ? "Alternar para tema claro"
                  : "Alternar para tema escuro"
              }
              title={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
              className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-dark-warning" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {/* Avatar + Menu de perfil */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                aria-label="Menu do usuário"
                className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm flex items-center justify-center">
                  ES
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-light-muted-text dark:text-dark-muted-text hidden sm:block" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-lg p-2 z-30">
                  <div className="px-2.5 py-2 border-b border-light-outline dark:border-dark-outline mb-1">
                    <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      Equipe Saúde
                    </p>
                    <p className="font-body text-[12px] text-light-muted-text dark:text-dark-muted-text">
                      monitoramento@petsaudeclima.br
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                  >
                    <User className="w-4 h-4" /> Perfil operacional
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                  >
                    <Settings className="w-4 h-4" /> Preferências
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-body-sm text-light-error dark:text-dark-error hover:bg-light-error-container dark:hover:bg-dark-error-container mt-1"
                  >
                    <LogOut className="w-4 h-4" /> Encerrar sessão
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Conteúdo Principal */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto space-y-6">
          {/* Cabeçalho da página Visão Geral */}
          <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase tracking-wider text-light-primary dark:text-dark-primary mb-1"
              >
                MONITORAMENTO DE SAÚDE ANIMAL E CLIMA
              </p>
              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
              >
                Bom dia, equipe Pet Saúde Clima.
              </h1>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md text-light-muted-text dark:text-dark-muted-text mt-1"
              >
                Acompanhe as condições climáticas e os indicadores de risco para
                a saúde animal.
              </p>
            </div>

            {/* Seletor de período + Botão de filtros */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-1">
                {[
                  { id: "7d", label: "Últimos 7 dias" },
                  { id: "30d", label: "30 dias" },
                  { id: "custom", label: "Personalizado" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPeriod(opt.id)}
                    className={`px-3 py-1.5 rounded-sm font-label text-label-sm transition-colors duration-state-change ${
                      period === opt.id
                        ? "bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                        : "text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                data-component-id="button-with-icon"
                data-component-type="button"
                data-component-variant="with-icon"
                type="button"
                onClick={() => setShowFiltersPanel((v) => !v)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded border font-label text-label-lg transition-colors duration-state-change ${
                  showFiltersPanel
                    ? "bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary"
                    : "bg-light-surface dark:bg-dark-surface border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                <span data-design-text-token="label-lg">Filtros</span>
              </button>
            </div>
          </section>

          {/* Painel de filtros expansível */}
          {showFiltersPanel && (
            <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <span className="block font-label text-label-sm text-light-muted-text dark:text-dark-muted-text mb-1">
                    Espécie monitorada
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[
                      "Todos os animais",
                      "Cães",
                      "Gatos",
                      "Pequenos mamíferos",
                    ].map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => setSpeciesFilter(sp)}
                        className={`px-2.5 py-1 rounded text-body-sm border transition-colors ${
                          speciesFilter === sp
                            ? "bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary font-medium"
                            : "border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant"
                        }`}
                      >
                        {sp}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSpeciesFilter("Todos os animais");
                  setRiskFilter("Todos");
                  setSelectedMacro("Todas as regiões");
                }}
                className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
              >
                Limpar filtros
              </button>
            </section>
          )}

          {/* Banner horizontal de alerta contextual */}
          {showBanner && (
            <div
              role="alert"
              data-component-id="alert-error"
              data-component-type="alert"
              data-component-variant="error"
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-light-error-container dark:bg-dark-error-container border border-light-primary/20 dark:border-dark-primary/30 text-light-on-error-container dark:text-dark-on-error-container"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle
                  className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                />
                <span
                  data-design-text-token="body-md"
                  className="font-body text-body-md font-medium"
                >
                  Alerta climático: temperaturas elevadas previstas para as
                  próximas 48 horas. Atenção especial aos animais expostos ao
                  calor.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowBanner(false)}
                aria-label="Dispensar alerta"
                className="p-1 rounded hover:bg-light-primary/10 dark:hover:bg-dark-primary/15 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <StatCards period={period} />

          <ChartsSection
            chartData={chartData}
            isDark={isDark}
            axisColor={axisColor}
            gridColor={gridColor}
            riskLineColor={riskLineColor}
            tempLineColor={tempLineColor}
            humLineColor={humLineColor}
          />

          <RegionsTable
            tableSearch={tableSearch}
            setTableSearch={setTableSearch}
            riskFilter={riskFilter}
            setRiskFilter={setRiskFilter}
            setCurrentPage={setCurrentPage}
            showAllRegions={showAllRegions}
            setShowAllRegions={setShowAllRegions}
            paginatedRegions={paginatedRegions}
            filteredRegions={filteredRegions}
            setSelectedMapRegion={setSelectedMapRegion}
            currentPage={currentPage}
            totalPages={totalPages}
          />

          {/* Mapa de distribuição territorial */}
          <TerritorialRiskMap
            regions={REGIONS_DATA}
            selectedRegion={selectedMapRegion}
            onSelectRegion={setSelectedMapRegion}
            isDark={isDark}
          />

          <AlertsRecommendations />
        </main>
      </div>
    </div>
  );
}

export default App;
