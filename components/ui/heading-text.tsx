export function HeadingText({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-4xl mx-auto text-center font-bangla mb-12 px-4">
      <h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 max-w-2xl text-center mx-auto"
        style={{ fontFamily: "var(--font-hindi-siliguri)" }}
      >
        {title}
      </h2>
      <p
        className="text-lg md:text-xl text-muted-foreground leading-relaxed"
        style={{ fontFamily: "var(--font-hindi-siliguri)" }}
      >
        {description}
      </p>
    </div>
  );
}
