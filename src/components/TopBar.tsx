import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from "@/components/ui/drawer";
import Sidebar from "./Sidebar";
import { Menu } from "lucide-react";

const TopBar = () => {
  return (
    <header className="h-10 bg-background border-b border-border flex items-center px-4 flex-shrink-0">
      <div className="flex items-center w-full">
        {/* Mobile menu trigger */}
        <div className="mr-2 md:hidden">
          <Drawer>
            <DrawerTrigger asChild>
              <button className="p-1.5 rounded-md hover:bg-secondary transition-colors">
                <Menu className="w-5 h-5 text-foreground" />
              </button>
            </DrawerTrigger>
            <DrawerContent>
              <div className="p-2">
                <Sidebar />
                <div className="mt-4 text-center">
                  <DrawerClose asChild>
                    <button className="px-3 py-2 bg-primary text-primary-foreground rounded-md">
                      Close
                    </button>
                  </DrawerClose>
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </div>

        <span className="text-xs font-bold tracking-wider text-navy uppercase">
          Lightning Design System 2
        </span>
      </div>
    </header>
  );
};

export default TopBar;
