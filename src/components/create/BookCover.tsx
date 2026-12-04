interface BookCoverProps {
  photoUrls: readonly string[];
  title: string;
  message: string;
}

/** Front-cover mockup: 1 to 4 photos, an optional title card and the cover message. */
export function BookCover({ photoUrls, title, message }: BookCoverProps) {
  const photos = photoUrls.slice(0, 4);
  const count = photos.length;

  return (
    <div className="relative h-full w-full overflow-hidden bg-surface-cream">
      {count > 0 && (
        <div
          className={`grid h-full w-full gap-0.5 ${
            count === 1 ? "grid-cols-1" : count === 2 ? "grid-cols-2" : "grid-cols-2 grid-rows-2"
          }`}
        >
          {photos.map((url, index) => (
            <img
              key={`${url}-${index}`}
              src={url}
              alt={`Cover photo ${index + 1}`}
              className={`h-full w-full object-cover ${
                count === 3 && index === 0 ? "row-span-2" : ""
              }`}
            />
          ))}
        </div>
      )}
      {(title || message) && (
        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 rounded-2xl border-2 border-foreground bg-card/95 px-4 py-3 text-center">
          {title ? (
            <p className="font-display text-lg font-bold uppercase leading-tight text-foreground">
              {title}
            </p>
          ) : null}
          {message ? <p className="mt-1 text-xs text-muted-foreground">{message}</p> : null}
        </div>
      )}
    </div>
  );
}
