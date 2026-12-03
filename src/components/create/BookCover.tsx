interface BookCoverProps {
  photoUrl: string | undefined;
  title: string;
  message: string;
}

/** Simple front-cover mockup: first photo, title card and cover message. */
export function BookCover({ photoUrl, title, message }: BookCoverProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface-cream">
      {photoUrl ? (
        <img src={photoUrl} alt="Front cover photo" className="h-full w-full object-cover" />
      ) : null}
      <div className="absolute inset-x-4 bottom-6 rounded-2xl border-2 border-foreground bg-card/95 px-4 py-3 text-center">
        <p className="font-display text-lg font-bold leading-tight text-foreground">{title}</p>
        {message ? <p className="mt-1 text-xs text-muted-foreground">{message}</p> : null}
      </div>
    </div>
  );
}
