function CustomChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-lg px-3.5 py-2.5 shadow-md">
      <p
        data-design-text-token="label-sm"
        className="font-label text-label-sm text-light-muted-text dark:text-dark-muted-text mb-1.5"
      >
        {label}
      </p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div
            key={entry.dataKey}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span
                data-design-text-token="body-sm"
                className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {entry.name}
              </span>
            </div>
            <span
              data-design-text-token="label-lg"
              className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface tabular-nums"
            >
              {entry.value}
              {entry.dataKey === "temperatura"
                ? " °C"
                : entry.dataKey === "umidade"
                  ? "%"
                  : "/100"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomChartTooltip;