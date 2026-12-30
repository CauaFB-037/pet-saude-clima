import {
  ThermometerSun,
  TrendingUp,
  MapPin,
  ShieldAlert,
  PawPrint,
} from "lucide-react";

function StatCards({ period }) {
  return (
              <section
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
            aria-label="Indicadores principais"
          >
            {/* Card 1 */}
            <article
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between hover:border-light-primary/40 dark:hover:border-dark-primary/40 transition-colors duration-state-change"
            >
              <header className="flex items-center justify-between gap-2 mb-3">
                <h2
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm font-medium text-light-muted-text dark:text-dark-muted-text"
                >
                  Índice de risco climático
                </h2>
                <span className="w-8 h-8 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <ThermometerSun className="w-4 h-4" aria-hidden="true" />
                </span>
              </header>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    data-design-text-token="display-lg"
                    className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface tabular-nums"
                  >
                    {period === "30d" ? "74/100" : "78/100"}
                  </span>
                  <span className="px-2 py-0.5 rounded-sm font-label text-label-sm bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary">
                    Atenção elevada
                  </span>
                </div>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text flex items-center gap-1"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-light-error dark:text-dark-error shrink-0" />
                  <span>+6 pts vs. semana anterior (demonstrativo)</span>
                </p>
              </div>
            </article>

            {/* Card 2 */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between hover:border-light-primary/40 dark:hover:border-dark-primary/40 transition-colors duration-state-change">
              <header className="flex items-start justify-between gap-2 mb-3">
                <h2
                  data-design-text-token="label-lg"
                  className="font-label text-label-lg text-light-muted-text dark:text-dark-muted-text"
                >
                  Regiões em alerta
                </h2>
                <span className="w-9 h-9 rounded bg-light-warning-container dark:bg-dark-warning-container text-light-warning dark:text-dark-warning flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
              </header>
              <div>
                <div className="flex items-baseline gap-2.5 mb-1.5">
                  <span
                    data-design-text-token="display-lg"
                    className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface tabular-nums"
                  >
                    06
                  </span>
                  <span className="px-2 py-0.5 rounded-sm font-label text-label-sm bg-light-warning-container dark:bg-dark-warning-container text-light-on-warning-container dark:text-dark-on-warning-container">
                    De 18 monitoradas
                  </span>
                </div>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text"
                >
                  Regiões que apresentam condições climáticas de atenção.
                </p>
              </div>
            </article>

            {/* Card 3 */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between hover:border-light-primary/40 dark:hover:border-dark-primary/40 transition-colors duration-state-change">
              <header className="flex items-start justify-between gap-2 mb-3">
                <h2
                  data-design-text-token="label-lg"
                  className="font-label text-label-lg text-light-muted-text dark:text-dark-muted-text"
                >
                  Alertas ativos
                </h2>
                <span className="w-9 h-9 rounded bg-light-error-container dark:bg-dark-error-container text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                </span>
              </header>
              <div>
                <div className="flex items-baseline gap-2.5 mb-1.5">
                  <span
                    data-design-text-token="display-lg"
                    className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface tabular-nums"
                  >
                    12
                  </span>
                  <span className="px-2 py-0.5 rounded-sm font-label text-label-sm bg-light-surface-variant dark:bg-dark-surface-variant text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    4 alta prioridade
                  </span>
                </div>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text"
                >
                  Alertas climáticos e preventivos em acompanhamento.
                </p>
              </div>
            </article>

            {/* Card 4 */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between hover:border-light-primary/40 dark:hover:border-dark-primary/40 transition-colors duration-state-change">
              <header className="flex items-start justify-between gap-2 mb-3">
                <h2
                  data-design-text-token="label-lg"
                  className="font-label text-label-lg text-light-muted-text dark:text-dark-muted-text"
                >
                  Animais monitorados
                </h2>
                <span className="w-9 h-9 rounded bg-light-success-container dark:bg-dark-success-container text-light-success dark:text-dark-success flex items-center justify-center shrink-0">
                  <PawPrint className="w-4 h-4" aria-hidden="true" />
                </span>
              </header>
              <div>
                <div className="flex items-baseline gap-2.5 mb-1.5">
                  <span
                    data-design-text-token="display-lg"
                    className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface tabular-nums"
                  >
                    1.248
                  </span>
                  <span className="px-2 py-0.5 rounded-sm font-label text-label-sm bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container">
                    Rede ativa
                  </span>
                </div>
                <p
                  data-design-text-token="body-sm"
                  className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text"
                >
                  Animais contemplados pelos dados monitorados.
                </p>
              </div>
            </article>
          </section>
  );
}

export default StatCards;