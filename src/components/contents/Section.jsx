// Shared layout for the content windows: picture on the left (top on phones),
// heading + text on the right.
export const Section = ({ img, alt, title, subtitle, children }) => (
  <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8 px-6 py-6 sm:px-8 sm:py-7 text-black/80 dark:text-white">
    <img
      src={img}
      alt={alt}
      className="w-28 sm:w-40 shrink-0 object-contain drop-shadow-lg"
    />
    <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-3 sm:min-w-[240px]">
      <div>
        <h1 className="text-2xl sm:text-3xl tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm text-black/50 dark:text-white/60">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </div>
  </div>
);

// Bordered button-style link in the site's accent colours
export const LinkButton = ({ href, children, external, ...rest }) => (
  <a
    href={href}
    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-orange-400 dark:border-red-400/80 text-black/75 dark:text-white hover:bg-orange-400 hover:text-white dark:hover:bg-red-400/80 transition-colors"
    {...rest}
  >
    {children}
  </a>
);
