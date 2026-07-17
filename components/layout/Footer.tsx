import { siteConfig } from "@/constants/data";
import { Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted">
            <span>Designed & Developed with</span>
            <Heart className="w-4 h-4 text-accent fill-accent" />
            <span>by</span>
            <span className="text-white font-medium">{siteConfig.name}</span>
          </div>
          <p className="text-sm text-muted">
            © {currentYear} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
