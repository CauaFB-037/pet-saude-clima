import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import CustomChartTooltip from "./CustomChartTooltip";
import { RISK_DISTRIBUTION } from "../data/mockData";

function ChartsSection({
  chartData,
  isDark,
  axisColor,
  gridColor,
  riskLineColor,
  tempLineColor,
  humLineColor,
}) {
  return ( 
              <section
            className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
            aria-label="Análise climática e distribuição"
          >
            {/* Gráfico Principal: Histórico climático e risco */}
            <article className="lg:col-span-8 bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between">
              <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                <div>
                  <h2
                    data-design-text-token="headline-md"
                    className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Evolução das condições climáticas
                  </h2>
                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-0.5"
                  >
                    Acompanhe a variação das condições ambientais durante o
                    período selecionado.
                  </p>
                </div>
                {/* Legenda limpa */}
                <div className="flex flex-wrap items-center gap-3 text-[12px]">
                  <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: riskLineColor }}
                    />
                    Índice de risco
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: tempLineColor }}
                    />
                    Temp. média (°C)
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: humLineColor }}
                    />
                    Umidade (%)
                  </span>
                </div>
              </header>

              <div className="w-full h-[270px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 8, right: 12, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={gridColor}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="dia"
                      tick={{ fill: axisColor, fontSize: 12 }}
                      axisLine={{ stroke: gridColor }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: axisColor, fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <RechartsTooltip content={<CustomChartTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="risco"
                      name="Índice de risco"
                      stroke={riskLineColor}
                      strokeWidth={2.5}
                      dot={{ r: 3.5, fill: riskLineColor }}
                      activeDot={{ r: 5 }}
                      isAnimationActive={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="temperatura"
                      name="Temperatura média"
                      stroke={tempLineColor}
                      strokeWidth={2}
                      dot={{ r: 3, fill: tempLineColor }}
                      isAnimationActive={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="umidade"
                      name="Umidade relativa"
                      stroke={humLineColor}
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      dot={{ r: 3, fill: humLineColor }}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </article>

            {/* Gráfico Secundário: Distribuição de risco por região */}
            <article className="lg:col-span-4 bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between">
              <header className="mb-2">
                <h2
                  data-design-text-token="headline-md"
                  className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Distribuição de risco por região
                </h2>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-0.5"
                >
                  Classificação atual das 18 localidades monitoradas.
                </p>
              </header>

              <div className="w-full h-[190px] relative flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={RISK_DISTRIBUTION}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={54}
                      outerRadius={78}
                      paddingAngle={3}
                      stroke="none"
                      isAnimationActive={false}
                    >
                      {RISK_DISTRIBUTION.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={isDark ? entry.colorDark : entry.colorLight}
                        />
                      ))}
                    </Pie>
                    <RechartsTooltip
                      formatter={(value, name) => [`${value} regiões`, name]}
                      contentStyle={{
                        backgroundColor: isDark ? "#182536" : "#FFFFFF",
                        borderColor: isDark ? "#26384D" : "#DCE6EE",
                        borderRadius: "8px",
                        fontSize: "13px",
                        color: isDark ? "#F0F6FA" : "#0A291E",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    18
                  </span>
                  <span className="font-body text-[12px] text-light-muted-text dark:text-dark-muted-text">
                    Regiões
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-light-outline dark:border-dark-outline">
                {RISK_DISTRIBUTION.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between text-body-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{
                          backgroundColor: isDark
                            ? item.colorDark
                            : item.colorLight,
                        }}
                      />
                      <span className="text-light-on-surface dark:text-dark-on-surface">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {item.value}
                      </span>
                      <span className="text-light-muted-text dark:text-dark-muted-text w-9 text-right">
                        {item.pct}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>
    );
}

export default ChartsSection;