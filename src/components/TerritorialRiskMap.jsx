import { useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import RiskBadge from "./RiskBadge";

function TerritorialRiskMap({
  regions,
  selectedRegion,
  onSelectRegion,
  isDark,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const activeRegion =
    regions.find((r) => r.id === (hoveredId || selectedRegion?.id)) ||
    regions[0];

  const getColor = (level) => {
    if (level === "Alto") return isDark ? "#EF6475" : "#B4233A";
    if (level === "Moderado") return isDark ? "#F59E0B" : "#B45309";
    return isDark ? "#41A35B" : "#15803D";
  };

  return (
    <article
      data-component-id="card-territorial-map"
      data-component-type="card"
      data-component-variant="elevated"
      className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between"
    >
      <header className="flex flex-wrap items-start justify-between gap-gutter-md mb-4">
        <div>
          <h2
            data-design-text-token="headline-md"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Mapa de risco territorial
          </h2>
          <p
            data-design-text-token="body-sm"
            className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-0.5"
          >
            Visualização geográfica das regiões monitoradas. Clique ou passe o
            cursor sobre os marcadores.
          </p>
        </div>
        <div className="flex items-center gap-gutter-md">
          {["Baixo", "Moderado", "Alto"].map((lvl) => (
            <div key={lvl} className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: getColor(lvl) }}
              />
              <span
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text"
              >
                {lvl}
              </span>
            </div>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Estilização cartográfica SVG */}
        <div className="lg:col-span-8 relative rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface-variant dark:bg-dark-surface-variant overflow-hidden min-h-[290px]">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full min-h-[290px] block"
            role="img"
            aria-label="Mapa estilizado das regiões monitoradas"
          >
            <defs>
              <pattern
                id="geoGrid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke={isDark ? "#303642" : "#E7E9ED"}
                  strokeWidth="0.35"
                />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#geoGrid)" />

            {/* Silhueta cartográfica estilizada do território monitorado */}
            <path
              d="M32 14 L52 10 L69 17 L82 28 L86 42 L77 58 L71 70 L58 81 L49 92 L41 85 L43 74 L32 63 L24 47 L22 30 Z"
              fill={isDark ? "#20252F" : "#FFFFFF"}
              stroke={isDark ? "#303642" : "#DFE2EC"}
              strokeWidth="0.9"
            />
            {/* Linhas internas de divisão macro-regional */}
            <path
              d="M32 45 Q52 42 78 44 M44 45 L46 76 M58 44 L66 68 M48 16 L54 43"
              fill="none"
              stroke={isDark ? "#303642" : "#E7E9ED"}
              strokeWidth="0.55"
              strokeDasharray="1.5 1.5"
            />

            {/* Marcadores circulares interativos */}
            {regions.map((reg) => {
              const color = getColor(reg.classificacao);
              const isActive = activeRegion?.id === reg.id;
              return (
                <g
                  key={reg.id}
                  transform={`translate(${reg.x}, ${reg.y})`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredId(reg.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onSelectRegion(reg)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${reg.nome}: Risco ${reg.classificacao}, Índice ${reg.indice}`}
                >
                  {isActive && (
                    <circle r="5.5" fill={color} fillOpacity="0.18" />
                  )}
                  <circle
                    r={isActive ? "3.1" : "2.3"}
                    fill={color}
                    stroke={isDark ? "#20252F" : "#FFFFFF"}
                    strokeWidth="0.9"
                  />
                </g>
              );
            })}
          </svg>

          {/* Coordenadas discretas */}
          <div className="absolute bottom-2.5 left-3 pointer-events-none">
            <span
              data-design-text-token="mono-sm"
              className="font-mono text-mono-sm text-light-muted-text dark:text-dark-muted-text"
            >
              LAT -15.79° · LON -47.88° · REDE DE ESTAÇÕES
            </span>
          </div>
        </div>

        {/* Painel de detalhe da região selecionada */}
        <div className="lg:col-span-4 rounded-lg border border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background p-4 flex flex-col justify-between gap-gutter-md">
          {activeRegion ? (
            <>
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    data-design-text-token="label-sm"
                    className="font-label text-label-sm uppercase text-light-muted-text dark:text-dark-muted-text"
                  >
                    {activeRegion.macro}
                  </span>
                  <RiskBadge level={activeRegion.classificacao} />
                </div>
                <h3
                  data-design-text-token="title-md"
                  className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
                >
                  {activeRegion.nome}
                </h3>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-1"
                >
                  Estação territorial ativa · Dados demonstrativos
                </p>
              </div>

              <div className="grid grid-cols-2 gap-gutter-md py-3 border-y border-light-outline dark:border-dark-outline">
                <div>
                  <span
                    data-design-text-token="label-sm"
                    className="block font-label text-label-sm text-light-muted-text dark:text-dark-muted-text"
                  >
                    Temperatura
                  </span>
                  <span
                    data-design-text-token="headline-md"
                    className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums"
                  >
                    {activeRegion.temperatura.toFixed(1).replace(".", ",")} °C
                  </span>
                </div>
                <div>
                  <span
                    data-design-text-token="label-sm"
                    className="block font-label text-label-sm text-light-muted-text dark:text-dark-muted-text"
                  >
                    Umidade
                  </span>
                  <span
                    data-design-text-token="headline-md"
                    className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums"
                  >
                    {activeRegion.umidade}%
                  </span>
                </div>
                <div>
                  <span
                    data-design-text-token="label-sm"
                    className="block font-label text-label-sm text-light-muted-text dark:text-dark-muted-text"
                  >
                    Índice de risco
                  </span>
                  <span
                    data-design-text-token="headline-md"
                    className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums"
                  >
                    {activeRegion.indice}/100
                  </span>
                </div>
                <div>
                  <span
                    data-design-text-token="label-sm"
                    className="block font-label text-label-sm text-light-muted-text dark:text-dark-muted-text"
                  >
                    Animais
                  </span>
                  <span
                    data-design-text-token="headline-md"
                    className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums"
                  >
                    {activeRegion.animais}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text"
                >
                  Variação semanal
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-label text-label-lg tabular-nums ${
                    activeRegion.direcao === "up"
                      ? "text-light-error dark:text-dark-error"
                      : "text-light-success dark:text-dark-success"
                  }`}
                >
                  {activeRegion.direcao === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {activeRegion.tendencia}
                </span>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default TerritorialRiskMap;