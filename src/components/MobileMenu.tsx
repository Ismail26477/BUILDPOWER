import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Home, Info, Wrench, FolderOpen, Star, MessageCircle, Image } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const navigate = useNavigate();

  const handleNav = (path: string) => {
    onClose();
    if (path.startsWith("#")) {
      // If not on home page, go to home first
      if (window.location.pathname !== "/") {
        navigate("/");
        setTimeout(() => {
          const el = document.getElementById(path.slice(1));
          el?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      } else {
        const el = document.getElementById(path.slice(1));
        el?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(path);
    }
  };

  const topItems = [
    { icon: Home, label: "Home", path: "#home" },
    { icon: Info, label: "About Us", path: "#about" },
  ];

  const bottomItems = [
    { icon: Image, label: "Gallery", path: "/gallery" },
    { icon: FolderOpen, label: "Projects", path: "#projects" },
    { icon: Star, label: "Reviews", path: "#reviews" },
    { icon: MessageCircle, label: "Contact", path: "#contact" },
  ];

  const serviceItems = [
    { label: "Construction Work", path: "/services/construction" },
    { label: "Electrical Services", path: "/services/electrical" },
    { label: "Solar Installation", path: "/services/solar" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-foreground/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 z-[70] w-[80%] max-w-xs bg-secondary shadow-2xl"
          >
            <div className="flex items-center justify-between p-5 border-b border-border/20">
              <span className="font-display text-secondary-foreground text-2xl tracking-wider">MENU</span>
              <button onClick={onClose} className="p-2 text-secondary-foreground">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="py-4">
              {topItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleNav(item.path)}
                  className="flex items-center gap-4 w-full px-6 py-4 text-secondary-foreground hover:bg-secondary/80 active:bg-muted/20 transition-colors"
                >
                  <item.icon className="w-5 h-5 text-primary" />
                  <span className="text-base font-medium">{item.label}</span>
                </motion.button>
              ))}

              {/* Services Dropdown - in the middle */}
              <div>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex items-center justify-between w-full px-6 py-4 text-secondary-foreground hover:bg-secondary/80 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Wrench className="w-5 h-5 text-primary" />
                    <span className="text-base font-medium">Services</span>
                  </div>
                  <motion.div animate={{ rotate: servicesOpen ? 180 : 0 }}>
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-secondary/60"
                    >
                      {serviceItems.map((item) => (
                        <button
                          key={item.label}
                          onClick={() => handleNav(item.path)}
                          className="block w-full text-left pl-16 pr-6 py-3 text-sm text-muted hover:text-primary transition-colors"
                        >
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {bottomItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (i + 3) * 0.05 }}
                  onClick={() => handleNav(item.path)}
                  className="flex items-center gap-4 w-full px-6 py-4 text-secondary-foreground hover:bg-secondary/80 active:bg-muted/20 transition-colors"
                >
                  <item.icon className="w-5 h-5 text-primary" />
                  <span className="text-base font-medium">{item.label}</span>
                </motion.button>
              ))}
            </div>

            <div className="absolute bottom-8 left-0 right-0 px-6">
              <a
                href="tel:+919876543210"
                className="block w-full py-3 text-center rounded-lg bg-primary text-primary-foreground font-semibold text-base active:opacity-80 transition-opacity"
              >
                📞 Call Now
              </a>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
