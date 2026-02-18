import { useState } from "react";
import { ChevronRight, Search, Cloud, ExternalLink } from "lucide-react";

const navItems = [
  { label: "Get Started", hasChildren: true },
  { label: "AI and SLDS 2", hasChildren: true },
  { label: "Foundations", hasChildren: true },
  { label: "Develop", hasChildren: true },
  { label: "Components", hasChildren: true },
  { label: "Patterns", hasChildren: true },
  { label: "Accessibility", hasChildren: true },
  { label: "Tools", hasChildren: true },
  { label: "SLDS 1", hasChildren: false, external: true },
];

const Sidebar = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <aside className="hidden md:flex w-60 border-r border-border bg-background flex-shrink-0 flex flex-col h-full overflow-y-auto">
      {/* Logo */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center gap-2">
          <Cloud className="w-6 h-6 text-primary" />
          <div>
            <span className="text-sm font-bold text-navy">
              Lightning Design System
            </span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary rounded-md transition-colors"
          >
            <span className="flex items-center gap-1">
              {item.label}
              {item.external && (
                <ExternalLink className="w-3 h-3 text-muted-foreground" />
              )}
            </span>
            {item.hasChildren && (
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            )}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
