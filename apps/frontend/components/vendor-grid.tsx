import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Vendor {
  name: string;
  slug: string;
  logo: string;
  certCount: number;
  description: string;
}

interface VendorCardProps {
  vendor: Vendor;
}

function VendorCard({ vendor }: VendorCardProps) {
  return (
    <Card className="p-6 bg-card border-border hover:bg-accent/50 transition-colors group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <img
            src={vendor.logo || "/placeholder.svg"}
            alt={`${vendor.name} logo`}
            className="w-12 h-12 object-contain"
          />
          <div>
            <h4 className="font-semibold text-card-foreground group-hover:text-accent-foreground">
              {vendor.name}
            </h4>
            <p className="text-sm text-muted-foreground">
              {vendor.certCount} certifications
            </p>
          </div>
        </div>
        <div className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          →
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4">{vendor.description}</p>

      <div className="mb-4">
        <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
          Popular Certifications
        </p>
      </div>

      <Link href={`/vendor/${vendor.slug}`}>
        <Button variant="outline" size="sm" className="w-full bg-transparent">
          View Certifications
        </Button>
      </Link>
    </Card>
  );
}

const vendors: Vendor[] = [
  {
    name: "Amazon Web Services",
    slug: "aws", // Added slug for routing
    logo: "/aws-logo.png",
    certCount: 12,
    description: "Cloud computing and infrastructure certifications",
  },
  {
    name: "Microsoft",
    slug: "microsoft", // Added slug for routing
    logo: "/microsoft-logo.png",
    certCount: 18,
    description: "Azure, Office 365, and enterprise technology certifications",
  },
  {
    name: "Google Cloud",
    slug: "google-cloud", // Added slug for routing
    logo: "/images/partners/google-cloud-logo.png",
    certCount: 8,
    description: "Google Cloud Platform and workspace certifications",
  },
  {
    name: "Cisco",
    slug: "cisco", // Added slug for routing
    logo: "/cisco-logo.png",
    certCount: 15,
    description: "Networking, security, and collaboration certifications",
  },
  {
    name: "CompTIA",
    slug: "comptia", // Added slug for routing
    logo: "/comptia-logo.png",
    certCount: 10,
    description: "IT fundamentals and cybersecurity certifications",
  },
  {
    name: "VMware",
    slug: "vmware", // Added slug for routing
    logo: "/vmware-logo.png",
    certCount: 7,
    description: "Virtualization and cloud infrastructure certifications",
  },
];

export default async function VendorGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {vendors.map((vendor) => (
        <VendorCard key={vendor.name} vendor={vendor} />
      ))}
    </div>
  );
}
