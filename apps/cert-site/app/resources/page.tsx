import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const resourceCategories = [
  {
    title: "Practice Tests",
    description: "Mock exams and practice questions to test your knowledge",
    resources: [
      {
        name: "AWS Practice Exams",
        description: "Official AWS practice tests for all certification levels",
        type: "Official",
        url: "#",
        free: false,
      },
      {
        name: "Microsoft Learn Practice",
        description: "Free practice assessments for Azure certifications",
        type: "Official",
        url: "#",
        free: true,
      },
      {
        name: "ExamTopics",
        description: "Community-driven practice questions and dumps",
        type: "Community",
        url: "#",
        free: true,
      },
    ],
  },
  {
    title: "Documentation",
    description: "Official documentation and learning materials",
    resources: [
      {
        name: "AWS Documentation",
        description: "Comprehensive AWS service documentation",
        type: "Official",
        url: "#",
        free: true,
      },
      {
        name: "Microsoft Learn",
        description: "Free learning paths for Microsoft technologies",
        type: "Official",
        url: "#",
        free: true,
      },
      {
        name: "Google Cloud Docs",
        description: "Complete Google Cloud Platform documentation",
        type: "Official",
        url: "#",
        free: true,
      },
    ],
  },
  {
    title: "Video Courses",
    description: "Video-based learning content and tutorials",
    resources: [
      {
        name: "A Cloud Guru",
        description: "Comprehensive cloud certification courses",
        type: "Paid",
        url: "#",
        free: false,
      },
      {
        name: "Coursera",
        description: "University-level courses with certificates",
        type: "Paid",
        url: "#",
        free: false,
      },
      {
        name: "YouTube Channels",
        description: "Free educational content from experts",
        type: "Community",
        url: "#",
        free: true,
      },
    ],
  },
  {
    title: "Books & eBooks",
    description: "Study guides and reference materials",
    resources: [
      {
        name: "Official Cert Guides",
        description: "Publisher-approved certification study guides",
        type: "Official",
        url: "#",
        free: false,
      },
      {
        name: "O'Reilly Learning",
        description: "Technical books and interactive learning",
        type: "Paid",
        url: "#",
        free: false,
      },
      {
        name: "Free PDF Guides",
        description: "Community-created study materials",
        type: "Community",
        url: "#",
        free: true,
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Certification Resources
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Discover the best study materials, practice tests, and learning
            resources to help you succeed in your certification journey.
          </p>
        </div>

        {/* Resource Categories */}
        <div className="space-y-16">
          {resourceCategories.map((category, index) => (
            <div key={index}>
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-3">
                  {category.title}
                </h2>
                <p className="text-muted-foreground">{category.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.resources.map((resource, resourceIndex) => (
                  <Card
                    key={resourceIndex}
                    className="bg-card border-border hover:border-muted-foreground/50 transition-colors"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg text-foreground">
                          {resource.name}
                        </CardTitle>
                        <div className="flex gap-2">
                          <Badge
                            variant={
                              resource.type === "Official"
                                ? "default"
                                : resource.type === "Paid"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {resource.type}
                          </Badge>
                          {resource.free && (
                            <Badge
                              variant="outline"
                              className="text-green-400 border-green-400"
                            >
                              Free
                            </Badge>
                          )}
                        </div>
                      </div>
                      <CardDescription className="text-muted-foreground">
                        {resource.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                      >
                        View Resource
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-24 text-center">
          <Card className="bg-card border-border max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">
                Need More Help?
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Check out our comprehensive study guide for structured learning
                paths and expert tips.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/study-guide">
                <Button className="w-full">View Study Guide</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
