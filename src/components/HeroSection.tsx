import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section
      className="relative w-full overflow-hidden rounded-none"
      style={{ minHeight: 280 }}
    >
      <img
        src={heroBanner}
        alt="Lightning Design System hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="relative z-10 px-6 md:px-12 py-12 md:py-16 flex flex-col justify-end h-full"
        style={{ minHeight: 280 }}
      >
        <h1 className="text-3xl md:text-5xl font-light text-primary-foreground mb-3 tracking-tight">
          Lightning Design System 2
        </h1>
        <p className="text-xs md:text-sm font-medium text-primary-foreground/80 mb-1">
          Winter 26' v2.3.0
        </p>
        <p className="text-xs md:text-sm text-primary-foreground/60 mb-6 md:mb-8">
          Styleguide updated 4 days ago
        </p>
        <p className="text-base md:text-lg font-bold text-brand-coral">
          Bring your brand to life.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
