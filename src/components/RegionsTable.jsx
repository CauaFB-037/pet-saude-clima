import {
  Search,
  TrendingUp,
  TrendingDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import RiskBadge from "./RiskBadge";

function RegionsTable({
  tableSearch,
  setTableSearch,
  riskFilter,
  setRiskFilter,
  setCurrentPage,
  showAllRegions,
  setShowAllRegions,
  paginatedRegions,
  filteredRegions,
  setSelectedMapRegion,
  currentPage,
  totalPages,
}) {
  return (
    <section
      data-component-id="table-interactive"
      data-component-type="table"
      data-component-variant="interactive"
      className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg shadow-sm overflow-hidden"
    >
      <div className="p-5 border-b border-light-outline dark:border-dark-outline flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Regiões que precisam de atenção
          </h2>
          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-0.5"
          >
            Ranking de localidades com maior exposição a condições climáticas
            desfavoráveis.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Pesquisa por região */}
          <div className="relative">
            <Search className="w-4 h-4 text-light-muted-text dark:text-dark-muted-text absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              placeholder="Filtrar região..."
              aria-label="Pesquisar por região"
              className="pl-9 pr-3 py-1.5 w-48 sm:w-56 rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline font-body text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-muted-text dark:placeholder:text-dark-muted-text focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
            />
          </div>

          {/* Filtro por classificação */}
          <select
            value={riskFilter}
            onChange={(e) => {
              setRiskFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filtrar por classificação de risco"
            className="rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline px-3 py-1.5 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary dark:focus:ring-dark-primary"
          >
            <option value="Todos">Todas classificações</option>
            <option value="Alto">Risco Alto</option>
            <option value="Moderado">Risco Moderado</option>
            <option value="Baixo">Risco Baixo</option>
          </select>

          {/* Botão Ver todas as regiões */}
          <button
            data-component-id="button-secondary"
            data-component-type="button"
            data-component-variant="secondary"
            type="button"
            onClick={() => setShowAllRegions((v) => !v)}
            className="px-3.5 py-1.5 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
          >
            {showAllRegions ? "Mostrar resumo" : "Ver todas as regiões"}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-outline dark:border-dark-outline">
              <th
                scope="col"
                className="py-3 px-5 font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text bg-light-surface-variant dark:bg-[#192838]"
              >
                Região
              </th>
              <th
                scope="col"
                className="py-3 px-4 font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text bg-light-surface-variant dark:bg-[#192838]"
              >
                Temperatura
              </th>
              <th
                scope="col"
                className="py-3 px-4 font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text bg-light-surface-variant dark:bg-[#192838]"
              >
                Umidade
              </th>
              <th
                scope="col"
                className="py-3 px-4 font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text bg-light-surface-variant dark:bg-[#192838]"
              >
                Índice de risco
              </th>
              <th
                scope="col"
                className="py-3 px-4 font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text bg-light-surface-variant dark:bg-[#192838]"
              >
                Classificação
              </th>
              <th
                scope="col"
                className="py-3 px-5 font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text bg-light-surface-variant dark:bg-[#192838]"
              >
                Tendência
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline dark:divide-dark-outline">
            {paginatedRegions.length > 0 ? (
              paginatedRegions.map((reg) => (
                <tr
                  key={reg.id}
                  onClick={() => setSelectedMapRegion(reg)}
                  className="cursor-pointer hover:bg-light-surface-variant/70 dark:hover:bg-dark-surface-variant/60 transition-colors duration-state-change"
                >
                  <td className="py-3.5 px-5">
                    <div className="font-body text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                      {reg.nome}
                    </div>
                    <div className="font-body text-[12px] text-light-muted-text dark:text-dark-muted-text">
                      {reg.macro} · {reg.animais} animais
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-body text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {reg.temperatura.toFixed(1).replace(".", ",")} °C
                  </td>
                  <td className="py-3.5 px-4 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {reg.umidade}%
                  </td>
                  <td className="py-3.5 px-4 font-label text-label-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {reg.indice}/100
                  </td>
                  <td className="py-3.5 px-4">
                    <RiskBadge level={reg.classificacao} />
                  </td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`inline-flex items-center gap-1 font-body text-body-sm font-medium tabular-nums ${
                        reg.direcao === "up"
                          ? "text-light-error dark:text-dark-error"
                          : "text-light-success dark:text-dark-success"
                      }`}
                    >
                      {reg.direcao === "up" ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      {reg.tendencia}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="py-8 px-5 text-center font-body text-body-md text-light-muted-text dark:text-dark-muted-text"
                >
                  Nenhuma região encontrada para os filtros selecionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      <div className="px-5 py-3 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-3">
        <span className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text tabular-nums">
          Exibindo {paginatedRegions.length} de {filteredRegions.length} regiões
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-outline dark:border-dark-outline text-body-sm text-light-on-surface dark:text-dark-on-surface disabled:bg-light-surface-variant dark:disabled:bg-dark-surface-variant disabled:text-light-muted-text dark:disabled:text-dark-muted-text disabled:cursor-not-allowed hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
          >
            <ChevronLeft className="w-4 h-4" /> Anterior
          </button>
          <span className="font-label text-label-sm text-light-muted-text dark:text-dark-muted-text tabular-nums px-1">
            Página {currentPage} de {totalPages}
          </span>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-light-outline dark:border-dark-outline text-body-sm text-light-on-surface dark:text-dark-on-surface disabled:bg-light-surface-variant dark:disabled:bg-dark-surface-variant disabled:text-light-muted-text dark:disabled:text-dark-muted-text disabled:cursor-not-allowed hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
          >
            Próxima <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default RegionsTable;
