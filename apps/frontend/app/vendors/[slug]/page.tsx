import ExamTypeFilter from "@/components/exam-type-filter";
import { ExamLevel } from "@repo/db/db";
import {
  getDisplayVendorBySlug,
  getDisplayVendorByUid,
  getVendorExamsByType,
} from "@repo/db/queries";
import Link from "next/link";
import React, { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, BookOpen, Users } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vendor = await getDisplayVendorBySlug(slug);

  if (!vendor) {
    return {
      title: "Vendor not found | Certificate Directory",
      description: "The requested vendor could not be found.",
      robots: "noindex, nofollow",
    };
  }

  const title = `${vendor.name} Certification Exams | Practice Questions & Study Guides`;
  const description = vendor.bio
    ? `${vendor.bio} - Explore ${vendor.name} certification exams with practice questions, study guides, and exam resources.`
    : `Explore ${vendor.name} certification exams with practice questions, study guides, and comprehensive exam resources.`;

  return {
    title,
    description,
    keywords: [
      vendor.name,
      "certification",
      "exam",
      "practice questions",
      "study guide",
      "certification prep",
      "IT certification",
      "professional certification",
    ],
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Certificate Directory",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: `/vendors/${slug}`,
    },
  };
}

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const { slug } = await params;
  const { type } = await searchParams;

  const enumValues: readonly ExamLevel[] = [
    "FREE",
    "ASSOCIATE",
    "EXPERT",
    "PROFESSIONAL",
  ];
  const normalizedType = Array.isArray(type) ? type[0] : type;
  const examType: ExamLevel = enumValues.includes(
    (normalizedType as ExamLevel) ?? ("FREE" as ExamLevel)
  )
    ? (normalizedType as ExamLevel)
    : ("FREE" as ExamLevel);

  return (
    <div className="block-space big-container">
      <Suspense fallback={<VendorHeaderSkeleton />}>
        <VendorHeader slug={slug} />
      </Suspense>

      <div className="mt-8 mb-6">
        <Suspense>
          <ExamTypeFilter examType={examType} />
        </Suspense>
      </div>

      <Suspense fallback={<ExamsGridSkeleton />}>
        <FetchExams slug={slug} type={examType} />
      </Suspense>
    </div>
  );
};

export default page;

async function VendorHeader({ slug }: { slug: string }) {
  const vendor = await getDisplayVendorBySlug(slug);

  if (!vendor) {
    return (
      <Card className="border-destructive/20 bg-destructive/5">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <Building2 className="h-8 w-8 text-destructive" />
            <div>
              <h1 className="text-2xl font-bold text-destructive">
                Vendor Not Found
              </h1>
              <p className="text-muted-foreground">
                The requested vendor could not be found.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
              <Building2 className="h-8 w-8 text-primary" />
            </div>
            <div>
              <CardTitle className="text-3xl font-bold">
                {vendor.name}
              </CardTitle>
              {vendor.bio && (
                <p className="mt-2 text-lg text-muted-foreground leading-relaxed">
                  {vendor.bio}
                </p>
              )}
            </div>
          </div>
          <Badge variant="outline" className="text-sm">
            <Users className="mr-1 h-3 w-3" />
            Certification Vendor
          </Badge>
        </div>
      </CardHeader>
    </Card>
  );
}

async function FetchExams({ slug, type }: { slug: string; type: string }) {
  const exams = await getVendorExamsByType(slug, type as ExamLevel);

  if (exams.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No exams found</h3>
            <p className="text-muted-foreground">
              No {type.toLowerCase()} level exams are available for this vendor
              at the moment.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          {type} Level Exams
          <Badge variant="secondary" className="ml-3">
            {exams.length} exam{exams.length !== 1 ? "s" : ""}
          </Badge>
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {exams.map((exam) => (
          <Card
            key={exam.id}
            className="group hover:shadow-md transition-all duration-200 hover:border-primary/20"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                  {exam.name}
                </CardTitle>
                <Badge variant="outline" className="text-xs shrink-0 ml-2">
                  {type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Link href={`/exams/${exam.slug}`}>
                <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Start Practice
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function VendorHeaderSkeleton() {
  return (
    <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-xl bg-muted animate-pulse" />
            <div className="space-y-2">
              <div className="h-8 w-48 bg-muted rounded animate-pulse" />
              <div className="h-4 w-96 bg-muted rounded animate-pulse" />
            </div>
          </div>
          <div className="h-6 w-32 bg-muted rounded animate-pulse" />
        </div>
      </CardHeader>
    </Card>
  );
}

function ExamsGridSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="h-8 w-48 bg-muted rounded animate-pulse" />
        <div className="h-6 w-20 bg-muted rounded animate-pulse" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardHeader className="pb-3">
              <div className="space-y-2">
                <div className="h-6 w-full bg-muted rounded animate-pulse" />
                <div className="h-4 w-16 bg-muted rounded animate-pulse" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-10 w-full bg-muted rounded animate-pulse" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
