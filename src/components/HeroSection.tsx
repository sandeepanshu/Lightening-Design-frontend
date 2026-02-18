import heroBanner from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden rounded-none" style={{ minHeight: 380 }}>
      <img
        src={heroBanner}
        alt="Lightning Design System hero"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-10 px-12 py-16 flex flex-col justify-end h-full" style={{ minHeight: 380 }}>
        <h1 className="text-5xl font-light text-primary-foreground mb-3 tracking-tight">
          Lightning Design System 2
        </h1>
        <p className="text-sm font-medium text-primary-foreground/80 mb-1">
          Winter 26' v2.3.0
        </p>
        <p className="text-sm text-primary-foreground/60 mb-8">
          Styleguide updated 4 days ago
        </p>
        <p className="text-lg font-bold text-brand-coral">
          Bring your brand to life.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
