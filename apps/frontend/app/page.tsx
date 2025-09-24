import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import VendorGrid from "@/components/vendor-grid";
import { ExamTypeFilter } from "@/components/exam-type-filter";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certification Hub",
  description: "Find your next certification",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
          Find Your Next Certification
        </h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          Discover and explore professional certifications from leading
          technology vendors. Filter by level, type, and vendor to find the
          perfect certification path for your career.
        </p>
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Search certifications..."
            className="pl-12 h-12 text-base bg-input border-border"
          />
        </div>
      </section>

      {/* Vendors Section */}
      <section id="vendors" className="container mx-auto px-6 py-16">
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Certification Vendors
          </h3>
          <p className="text-muted-foreground">
            Browse certifications by leading technology companies and
            organizations.
          </p>
        </div>
        <Suspense fallback={<div>Loading...</div>}>
          <VendorGrid />
        </Suspense>
      </section>

      {/* Exam Types Section */}
      <section id="exams" className="container mx-auto px-6 py-16">
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-foreground mb-4">
            Exam Types
          </h3>
          <p className="text-muted-foreground">
            Filter certifications by level and cost to find the right fit for
            your experience.
          </p>
        </div>
        <ExamTypeFilter />
      </section>
    </div>
  );
}
