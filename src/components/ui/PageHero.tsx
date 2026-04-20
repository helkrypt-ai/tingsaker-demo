interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  small?: boolean;
}

export function PageHero({ title, subtitle, image, small = false }: PageHeroProps) {
  return (
    <section className={`relative flex items-end ${small ? "h-48" : "h-72 md:h-80"} overflow-hidden`}>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-forest)]/80 via-[var(--color-forest)]/40 to-transparent" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 pt-20">
        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/80 text-base md:text-lg max-w-2xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
