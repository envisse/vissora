export function QuoteSection({ quote }: { quote: string }) {
  const suffix = "rumah.";
  const emphasis = quote.endsWith(suffix);

  return (
    <section className="quote" aria-label="Kutipan">
      <span aria-hidden="true">“</span>
      <blockquote>
        {emphasis ? (
          <>
            {quote.slice(0, -suffix.length)}
            <em>{suffix}</em>
          </>
        ) : (
          quote
        )}
      </blockquote>
      <p>OUR KIND OF FOREVER</p>
    </section>
  );
}
