import {
  ThumbsUp,
  ThumbsDown,
  Menu,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import cardDiscover from "@/assets/card-discover.jpg";
import cardOptin from "@/assets/card-optin.jpg";
import cardAdmins from "@/assets/card-admins.jpg";
import cardDesigners from "@/assets/card-designers.jpg";
import cardDevelopers from "@/assets/card-developers.jpg";
import cardAiSlds from "@/assets/card-ai-slds.jpg";
import cardAgentic from "@/assets/card-agentic.jpg";
import cardConnectBg from "@/assets/card-connect-bg.jpg";

interface FeatureCardProps {
  image: string;
  title: string;
  description: string;
  className?: string;
}

const FeatureCard = ({
  image,
  title,
  description,
  className = "",
}: FeatureCardProps) => (
  <div
    className={`border border-border rounded-lg overflow-hidden bg-card hover:shadow-md transition-shadow ${className}`}
  >
    <img src={image} alt={title} className="w-full h-40 object-cover" />
    <div className="p-5">
      <h3 className="text-base font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);

interface ConnectCardProps {
  icon: React.ReactNode;
  title: string;
}

const ConnectCard = ({ icon, title }: ConnectCardProps) => (
  <div className="border border-border rounded-lg overflow-hidden bg-card hover:shadow-md transition-shadow">
    <div className="h-24 relative overflow-hidden">
      <img src={cardConnectBg} alt="" className="w-full h-full object-cover" />
      <div className="absolute top-4 left-4 text-brand-coral">{icon}</div>
    </div>
    <div className="p-4">
      <h3 className="text-sm font-bold text-foreground">{title}</h3>
    </div>
  </div>
);

const ContentSection = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
      {/* Table of contents icon */}
      <div className="flex justify-end mb-6">
        {/* <button className="p-2 border border-border rounded-lg hover:bg-secondary transition-colors">
          <Menu className="w-5 h-5 text-muted-foreground" />
        </button> */}
      </div>

      {/* Welcome section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-foreground mb-6">
          Welcome to SLDS 2
        </h2>
        <div className="w-full aspect-video bg-navy rounded-lg flex items-center justify-center mb-4">
          {/* <div className="text-center text-primary-foreground/60">
            <div className="w-16 h-16 rounded-full border-2 border-primary-foreground/40 flex items-center justify-center mx-auto mb-2">
              <div className="w-0 h-0 border-l-[12px] border-l-primary-foreground/60 border-y-[8px] border-y-transparent ml-1" />
            </div>
            <p className="text-sm">0:00 / 1:33</p>
          </div> */}
        </div>
      </section>

      {/* Pro-code section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Pro-code control, no-code design
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-8">
          What makes SLDS 2 different is a new architecture that prioritizes CSS
          custom properties and offers new tools that make it easier to
          validate, migrate, and create components. SLDS 2 is expanding to
          support the dynamic UI needs of generative-AI experiences.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
          <FeatureCard
            image={cardDiscover}
            title="Discover what's new with SLDS 2"
            description="Streamline your workflow, configure your brand, shift from design to code efficiently."
          />
          <FeatureCard
            image={cardOptin}
            title="Opt in to SLDS 2"
            description="Get step-by-step role-based instructions for making the transition to SLDS 2."
          />
        </div>
      </section>

      {/* Build faster section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          Build faster, future-proof your org
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-8">
          You can customize Salesforce with a flexible UI framework, advanced
          theming options, and robust tools for designers and developers. SLDS 2
          paves the way to dark mode and sets the foundation for future agentic
          capabilities.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <FeatureCard
            image={cardAdmins}
            title="Admins"
            description="Adopt Salesforce Cosmos to get the new design and SLDS 2 features."
          />
          <FeatureCard
            image={cardDesigners}
            title="Designers"
            description="Connect to essential components and tools to create great experiences."
          />
          <FeatureCard
            image={cardDevelopers}
            title="Developers"
            description="Access the framework for building consistent and scalable interfaces."
          />
        </div>
      </section>

      {/* AI-Powered section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-foreground mb-4">
          AI-Powered Coding with Built-in Design Intelligence
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-8">
          SLDS 2 enhances your AI-powered coding tools with design foundations
          to bring custom designs to life faster. With Figma-to-code automation,
          you can generate SLDS 2-compatible output that is accurate,
          consistent, and accessible.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
          <FeatureCard
            image={cardAiSlds}
            title="AI and SLDS 2"
            description="Reimagine how design systems work with AI."
          />
          <FeatureCard
            image={cardAgentic}
            title="Agentic Patterns"
            description="Create agentic experiences in Salesforce products."
          />
        </div>
      </section>

      {/* Let's connect section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-foreground mb-8">
          Let's connect
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <ConnectCard
            icon={<span className="text-2xl font-bold">in</span>}
            title="Salesforce Designers"
          />
          <ConnectCard
            icon={
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            }
            title="Designer Community"
          />
          <ConnectCard
            icon={
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            }
            title="Developer Community"
          />
          <ConnectCard
            icon={
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            }
            title="Roadmap"
          />
        </div>
      </section>

      {/* Help us improve */}
      <div className="flex items-center justify-end gap-3 mb-12">
        <span className="text-sm text-muted-foreground">Help us improve</span>
        <button className="p-1.5 hover:bg-secondary rounded transition-colors">
          <ThumbsUp className="w-5 h-5 text-muted-foreground" />
        </button>
        <button className="p-1.5 hover:bg-secondary rounded transition-colors">
          <ThumbsDown className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
};

export default ContentSection;
