import React from "react";
import ModeToggle from "./mode-toggle";

const Footer = () => {
  return (
    <footer className="border-t border-border mt-16 md:mt-24">
      <div className="container mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-4">
          <div className="order-2 md:order-1 text-center md:text-left text-sm text-muted-foreground">
            © 2025 CertDirectory. All rights reserved.
          </div>
          <nav className="order-1 md:order-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <a
              href="#about"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </a>
            <a
              href="#privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </a>
          </nav>
          <div className="order-3 md:order-3 flex justify-center md:justify-end">
            <ModeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
