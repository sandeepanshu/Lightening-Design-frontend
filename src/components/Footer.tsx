import { ChevronRight, ExternalLink } from "lucide-react";

const footerLinks = [
  { label: "Terms of Service", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Responsible Disclosure", href: "#" },
  { label: "Trust", href: "#" },
  { label: "Your Privacy Choices", href: "#" },
  { label: "Salesforce Legal", href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-navy-dark text-primary-foreground">
      {/* Get Started bar */}
      <div className="flex justify-end px-4 md:px-8 py-4 border-b border-primary-foreground/10">
        <a
          href="#"
          className="flex items-center gap-1 text-sm font-medium text-primary-foreground hover:underline"
        >
          Get Started <ChevronRight className="w-4 h-4" />
        </a>
      </div>

      {/* Links and copyright */}
      <div className="px-4 md:px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 mb-4">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-1 text-xs text-primary-foreground/70 hover:text-primary-foreground underline transition-colors"
            >
              {link.label} <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
        <p className="text-xs text-primary-foreground/50 leading-relaxed mb-2">
          © Copyright 2015-present Salesforce, Inc. All rights reserved. Various
          trademarks held by their respective owners.
        </p>
        <p className="text-xs text-primary-foreground/50">
          Salesforce, Inc. Salesforce Tower, 415 Mission Street, 3rd Floor, San
          Francisco, CA 94105, United States
        </p>
      </div>
    </footer>
  );
};

export default Footer;
