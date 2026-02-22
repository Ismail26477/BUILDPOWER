import { Menu, Phone } from "lucide-react";

interface HeaderProps {
  onMenuOpen: () => void;
}

const Header = ({ onMenuOpen }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-md border-b border-border/20">
      <div className="flex items-center justify-between px-4 h-14">
        <button
          onClick={onMenuOpen}
          className="p-2 rounded-lg text-secondary-foreground active:bg-secondary/80 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="font-display text-primary-foreground text-lg leading-none">B</span>
          </div>
          <span className="font-display text-secondary-foreground text-xl tracking-wider">
            BUILDPOWER
          </span>
        </div>

        <a
          href="tel:+919876543210"
          className="p-2 rounded-lg bg-primary text-primary-foreground active:opacity-80 transition-opacity"
          aria-label="Call us"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </header>
  );
};

export default Header;
