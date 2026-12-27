export default function PhotoAttribution({ attribution, overlay = false, className = '' }) {
  if (!attribution) return null;

  return (
    <div className={overlay
      ? `absolute bottom-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white ${className}`
      : `mt-2 text-xs text-slate-500 ${className}`}
    >
      Photo by{' '}
      <a
        href={attribution.fileUrl}
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        {attribution.author}
      </a>
      {' · '}
      <a
        href={attribution.licenseUrl}
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        {attribution.license}
      </a>
    </div>
  );
}
