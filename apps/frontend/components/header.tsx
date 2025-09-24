import React from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Menu, Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur">
      <div className="container mx-auto px-4 md:px-6 py-3 md:py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 md:gap-6">
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label="Open menu">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 p-0">
                  <div className="p-4 border-b">
                    <SheetHeader>
                      <SheetTitle>CertDirectory</SheetTitle>
                    </SheetHeader>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="Search certifications..."
                        className="pl-10 bg-input border-border"
                      />
                    </div>
                    <nav className="grid gap-2">
                      <a
                        href="#vendors"
                        className="px-3 py-2 rounded-md text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        Vendors
                      </a>
                      <a
                        href="#exams"
                        className="px-3 py-2 rounded-md text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        Exam Types
                      </a>
                      <a
                        href="#browse"
                        className="px-3 py-2 rounded-md text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                      >
                        Browse
                      </a>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <h1 className="text-lg md:text-xl font-semibold tracking-tight text-foreground">
              CertDirectory
            </h1>
            <nav className="hidden md:flex items-center gap-4 lg:gap-6">
              <a
                href="#vendors"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Vendors
              </a>
              <a
                href="#exams"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Exam Types
              </a>
              <a
                href="#browse"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Browse
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search certifications..."
                className="pl-10 w-[220px] md:w-64 bg-input border-border"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              className="hidden xs:inline-flex"
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
