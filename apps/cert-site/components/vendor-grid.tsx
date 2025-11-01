import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getDisplayVendors } from "@repo/db/queries";
import type { DisplayVendor } from "@repo/db/types";

interface VendorCardProps {
  vendor: DisplayVendor;
}

function VendorCard({ vendor }: VendorCardProps) {
  return (
    <Card className="p-6 bg-card border-border hover:bg-accent/50 transition-colors group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div>
            <h4 className="font-semibold text-card-foreground group-hover:text-accent-foreground">
              {vendor.name}
            </h4>
          </div>
        </div>
        <div className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          →
        </div>
      </div>

      {vendor.bio && (
        <p className="text-sm text-muted-foreground mb-4">{vendor.bio}</p>
      )}

      <div className="mb-4">
        <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
          Popular Certifications
        </p>
      </div>

      <Link href={`/vendors/${vendor.slug}`}>
        <Button variant="outline" size="sm" className="w-full bg-transparent">
          View Certifications
        </Button>
      </Link>
    </Card>
  );
}

export default async function VendorGrid() {
  const vendors = await getDisplayVendors();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {vendors.map((vendor: DisplayVendor) => (
        <VendorCard key={vendor.name} vendor={vendor} />
      ))}
    </div>
  );
}
