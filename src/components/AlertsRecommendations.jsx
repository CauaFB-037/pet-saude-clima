import {
  ThermometerSun,
  Droplets,
  Wind,
  AlertTriangle,
  Clock,
  Sun,
  HeartPulse,
  Info,
} from "lucide-react";

import {
  RECENT_ALERTS,
  PREVENTIVE_RECOMMENDATIONS,
} from "../data/mockData";

function AlertsRecommendations() {
  return (
    <section
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch"
            aria-label="Alertas e recomendações"
          >
            {/* Alertas recentes */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between">
              <div>
                <header className="flex items-center justify-between gap-2 mb-4">
                  <div>
                    <h2
                      data-design-text-token="headline-md"
                      className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                    >
                      Alertas recentes
                    </h2>
                    <p
                      data-design-text-token="body-sm"
                      className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-0.5"
                    >
                      Ocorrências ambientais em acompanhamento contínuo.
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-sm font-label text-label-sm bg-light-surface-variant dark:bg-dark-surface-variant text-light-muted-text dark:text-dark-muted-text">
                    Tempo real
                  </span>
                </header>

                <ul className="divide-y divide-light-outline dark:divide-dark-outline">
                  {RECENT_ALERTS.map((al) => {
                    const IconComp =
                      al.icon === "thermometer"
                        ? ThermometerSun
                        : al.icon === "droplets"
                          ? Droplets
                          : al.icon === "wind"
                            ? Wind
                            : AlertTriangle;
                    const isHigh = al.prioridade === "Alta";
                    return (
                      <li
                        key={al.id}
                        className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`w-8 h-8 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                              isHigh
                                ? "bg-light-error-container dark:bg-dark-error-container text-light-primary dark:text-dark-primary"
                                : "bg-light-warning-container dark:bg-dark-warning-container text-light-warning dark:text-dark-warning"
                            }`}
                          >
                            <IconComp className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-body text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                              {al.titulo}
                            </p>
                            <p className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-0.5">
                              {al.detalhe}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[12px] text-light-muted-text dark:text-dark-muted-text">
                              <span className="font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {al.regiao}
                              </span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Clock className="w-3 h-3" /> {al.dataHora}
                              </span>
                            </div>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 px-2 py-0.5 rounded-sm font-label text-label-sm ${
                            isHigh
                              ? "bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container"
                              : "bg-light-warning-container dark:bg-dark-warning-container text-light-on-warning-container dark:text-dark-on-warning-container"
                          }`}
                        >
                          {al.prioridade}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>

            {/* Recomendações preventivas */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg p-5 shadow-sm flex flex-col justify-between">
              <div>
                <header className="mb-4">
                  <h2
                    data-design-text-token="headline-md"
                    className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Recomendações preventivas
                  </h2>
                  <p
                    data-design-text-token="body-sm"
                    className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-0.5"
                  >
                    Orientações gerais de bem-estar térmico diante das condições
                    atuais.
                  </p>
                </header>

                <ul className="space-y-3">
                  {PREVENTIVE_RECOMMENDATIONS.map((rec) => {
                    const IconComp =
                      rec.icon === "droplets"
                        ? Droplets
                        : rec.icon === "sun"
                          ? Sun
                          : rec.icon === "heart"
                            ? HeartPulse
                            : Wind;
                    return (
                      <li
                        key={rec.id}
                        className="p-3 rounded-lg bg-light-surface-variant dark:bg-dark-surface-variant border border-light-outline/80 dark:border-dark-outline flex items-start gap-3"
                      >
                        <span className="w-8 h-8 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                          <IconComp className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-body text-body-md font-medium text-light-on-surface dark:text-dark-on-surface">
                            {rec.titulo}
                          </p>
                          <p className="font-body text-body-sm text-light-muted-text dark:text-dark-muted-text mt-0.5">
                            {rec.descricao}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <footer className="mt-4 pt-3 border-t border-light-outline dark:border-dark-outline flex items-start gap-2 text-[12px] text-light-muted-text dark:text-dark-muted-text">
                <Info
                  className="w-4 h-4 shrink-0 mt-0.5 text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                />
                <span>
                  Aviso: as recomendações acima têm caráter exclusivamente
                  preventivo e informativo, não constituindo diagnóstico nem
                  substituindo avaliação médico-veterinária presencial.
                </span>
              </footer>
            </article>
          </section>
  );
}

export default AlertsRecommendations;