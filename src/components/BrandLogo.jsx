function BrandLogo() {
  return (
    <div className="flex items-center gap-gutter-md">
      <div className="w-9 h-9 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0 shadow-sm">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          {/* Minimalist sun/climate arc + pet paw/pulse silhouette */}
          <path
            d="M12 3.5V5.5M18.36 5.64L16.95 7.05M20.5 12H18.5M5.64 5.64L7.05 7.05M3.5 12H5.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12 19.5C15.2 17.4 17.5 15.1 17.5 12.6C17.5 10.9 16.2 9.7 14.6 9.7C13.5 9.7 12.6 10.3 12 11.2C11.4 10.3 10.5 9.7 9.4 9.7C7.8 9.7 6.5 10.9 6.5 12.6C6.5 15.1 8.8 17.4 12 19.5Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          data-design-text-token="label-lg"
          className="block font-headline font-bold text-[13px] tracking-tight text-light-on-sidebar dark:text-dark-on-sidebar"
        >
          PET SAÚDE CLIMA
        </span>
        <span
          data-design-text-token="label-sm"
          className="block font-label text-label-sm text-light-muted-text dark:text-dark-muted-text"
        >
          Monitoramento Ambiental
        </span>
      </div>
    </div>
  );
}

export default BrandLogo;