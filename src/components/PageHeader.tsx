type Props = {
  title: string;
  description?: string;
};

export default function PageHeader({ title, description }: Props) {
  return (
    <section className="border-b border-accent bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <h1 className="text-3xl font-700 leading-tight tracking-wide text-ivory sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <div className="mt-4 h-[3px] w-20 bg-gold" aria-hidden="true" />
        {description && (
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
