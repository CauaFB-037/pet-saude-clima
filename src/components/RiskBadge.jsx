
function RiskBadge({ level }) {
  const config = {
    Baixo: {
      bg: "bg-light-success-container dark:bg-dark-success-container text-light-on-success-container dark:text-dark-on-success-container",
      dot: "bg-light-success dark:bg-dark-success",
    },
    Moderado: {
      bg: "bg-light-warning-container dark:bg-dark-warning-container text-light-on-warning-container dark:text-dark-on-warning-container",
      dot: "bg-light-warning dark:bg-dark-warning",
    },
    Alto: {
      bg: "bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container",
      dot: "bg-light-error dark:bg-dark-error",
    },
  }[level] || {
    bg: "bg-light-surface-variant dark:bg-dark-surface-variant text-light-on-surface-variant dark:text-dark-on-surface-variant",
    dot: "bg-light-muted-text dark:bg-dark-muted-text",
  };

  return (
    <span
      data-component-id={`badge-${level.toLowerCase()}`}
      data-component-type="badge"
      data-component-variant={
        level === "Alto"
          ? "error"
          : level === "Moderado"
            ? "warning"
            : "success"
      }
      role="status"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm ${config.bg}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${config.dot}`}
        aria-hidden="true"
      />
      <span
        data-design-text-token="label-sm"
        className="font-label text-label-sm"
      >
        {level}
      </span>
    </span>
  );
}

export default RiskBadge;
