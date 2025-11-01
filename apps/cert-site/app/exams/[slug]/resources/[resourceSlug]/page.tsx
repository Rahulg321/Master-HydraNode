import {
  getExamResources,
  getResourceBySlug,
  getExamMetadata,
} from "@repo/db/queries";
import { notFound } from "next/navigation";
import React from "react";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { ArrowLeft, Calendar, FileText, Clock } from "lucide-react";

export async function generateStaticParams({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resources = await getExamResources(slug);
  return resources?.map((resource) => ({ resourceSlug: resource.slug })) || [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; resourceSlug: string }>;
}) {
  const { resourceSlug } = await params;
  const resource = await getResourceBySlug(resourceSlug);

  return {
    title: `${resource?.title} - Resource`,
    description: `Additional resource: ${resource?.title}`,
  };
}

const page = async ({
  params,
}: {
  params: Promise<{ slug: string; resourceSlug: string }>;
}) => {
  const { slug, resourceSlug } = await params;
  const [resource, examMetadata] = await Promise.all([
    getResourceBySlug(resourceSlug),
    getExamMetadata(slug),
  ]);

  if (!resource) {
    return notFound();
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="border-b bg-card">
        <div className="max-w-4xl mx-auto p-6">
          {/* Breadcrumb Navigation */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/exams">Exams</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={`/exams/${slug}`}>
                    {examMetadata?.name || "Exam"}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={`/exams/${slug}/resources`}>Resources</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{resource.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Back Button */}
          <div className="mb-6">
            <Button variant="ghost" asChild className="mb-4">
              <Link href={`/exams/${slug}/resources`}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Resources
              </Link>
            </Button>
          </div>

          {/* Resource Header */}
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <Badge variant="secondary">Resource</Badge>
                </div>
                <h1 className="text-3xl font-bold tracking-tight">
                  {resource.title}
                </h1>
                {examMetadata?.description && (
                  <p className="text-lg text-muted-foreground">
                    {examMetadata.description}
                  </p>
                )}
              </div>
            </div>

            {/* Resource Metadata */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Created {formatDate(resource.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>Reading Time: ~5 min</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="prose prose-slate dark:prose-invert max-w-none">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="text-3xl font-bold tracking-tight mb-6 mt-8 first:mt-0 border-b border-border pb-2">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-2xl font-semibold tracking-tight mb-4 mt-8 border-b border-border/50 pb-2">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-xl font-semibold mb-3 mt-6">{children}</h3>
              ),
              h4: ({ children }) => (
                <h4 className="text-lg font-semibold mb-2 mt-4">{children}</h4>
              ),
              p: ({ children }) => (
                <p className="mb-4 leading-7 text-foreground">{children}</p>
              ),
              ul: ({ children }) => (
                <ul className="mb-4 pl-6 space-y-1">{children}</ul>
              ),
              ol: ({ children }) => (
                <ol className="mb-4 pl-6 space-y-1">{children}</ol>
              ),
              li: ({ children }) => (
                <li className="leading-7 text-foreground">{children}</li>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-primary bg-muted/50 pl-4 py-2 mb-4 italic">
                  {children}
                </blockquote>
              ),
              code: ({ children, className }) => {
                const isInline = !className;
                if (isInline) {
                  return (
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">
                      {children}
                    </code>
                  );
                }
                return (
                  <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono block p-4 mb-4 overflow-x-auto">
                    {children}
                  </code>
                );
              },
              pre: ({ children }) => (
                <pre className="bg-muted p-4 rounded-lg mb-4 overflow-x-auto border">
                  {children}
                </pre>
              ),
              table: ({ children }) => (
                <div className="overflow-x-auto mb-4">
                  <table className="w-full border-collapse border border-border rounded-lg">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="border border-border bg-muted px-4 py-2 text-left font-semibold">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border border-border px-4 py-2">{children}</td>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-foreground">
                  {children}
                </strong>
              ),
              em: ({ children }) => (
                <em className="italic text-foreground">{children}</em>
              ),
            }}
          >
            {resource.content}
          </ReactMarkdown>
        </div>

        {/* Footer Actions */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex items-center justify-between">
            <Button variant="outline" asChild>
              <Link href={`/exams/${slug}/resources`}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Resources
              </Link>
            </Button>
            <Button asChild>
              <Link href={`/exams/${slug}`}>Practice Questions</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
