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

const studyPaths = [
  {
    title: "Cloud Fundamentals",
    description: "Start your cloud journey with foundational concepts",
    duration: "4-6 weeks",
    level: "Beginner",
    certifications: [
      "AWS Cloud Practitioner",
      "Azure Fundamentals",
      "Google Cloud Digital Leader",
    ],
    steps: [
      "Understand cloud computing basics",
      "Learn about different service models (IaaS, PaaS, SaaS)",
      "Explore major cloud providers",
      "Practice with free tier accounts",
      "Take practice exams",
    ],
  },
  {
    title: "Solutions Architecture",
    description: "Design and implement scalable cloud solutions",
    duration: "8-12 weeks",
    level: "Associate",
    certifications: [
      "AWS Solutions Architect",
      "Azure Solutions Architect",
      "Google Cloud Architect",
    ],
    steps: [
      "Master compute and storage services",
      "Learn networking and security concepts",
      "Understand database options",
      "Practice designing architectures",
      "Build hands-on projects",
    ],
  },
  {
    title: "DevOps & Automation",
    description: "Implement CI/CD and infrastructure automation",
    duration: "10-14 weeks",
    level: "Professional",
    certifications: [
      "AWS DevOps Engineer",
      "Azure DevOps Engineer",
      "Google Cloud DevOps Engineer",
    ],
    steps: [
      "Learn infrastructure as code",
      "Master CI/CD pipelines",
      "Understand monitoring and logging",
      "Practice with automation tools",
      "Implement real-world scenarios",
    ],
  },
];

const studyTips = [
  {
    title: "Create a Study Schedule",
    description:
      "Dedicate consistent time daily for studying, even if it's just 30 minutes.",
    icon: "📅",
  },
  {
    title: "Hands-on Practice",
    description:
      "Use free tier accounts to practice with real cloud services and scenarios.",
    icon: "💻",
  },
  {
    title: "Join Communities",
    description:
      "Connect with other learners through forums, Discord servers, and study groups.",
    icon: "👥",
  },
  {
    title: "Take Practice Exams",
    description:
      "Regularly test your knowledge with practice questions and mock exams.",
    icon: "📝",
  },
  {
    title: "Document Your Learning",
    description:
      "Keep notes and create your own reference materials as you study.",
    icon: "📚",
  },
  {
    title: "Stay Updated",
    description:
      "Cloud services evolve rapidly - follow official blogs and announcements.",
    icon: "🔄",
  },
];

export default function StudyGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Study Guide
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Follow structured learning paths and expert tips to maximize your
            certification success. From beginner to expert, we'll guide you
            every step of the way.
          </p>
        </div>

        {/* Study Paths */}
        <div className="mb-24">
          <h2 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Learning Paths
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {studyPaths.map((path, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-muted-foreground/50 transition-colors"
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-xl text-foreground">
                      {path.title}
                    </CardTitle>
                    <Badge
                      variant={
                        path.level === "Beginner"
                          ? "outline"
                          : path.level === "Associate"
                            ? "secondary"
                            : "default"
                      }
                    >
                      {path.level}
                    </Badge>
                  </div>
                  <CardDescription className="text-muted-foreground mb-4">
                    {path.description}
                  </CardDescription>
                  <div className="text-sm text-muted-foreground mb-4">
                    Duration: {path.duration}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-foreground mb-2">
                      Target Certifications:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {path.certifications.map((cert, certIndex) => (
                        <Badge
                          key={certIndex}
                          variant="outline"
                          className="text-xs"
                        >
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-foreground mb-3">
                      Study Steps:
                    </h4>
                    <ol className="space-y-2">
                      {path.steps.map((step, stepIndex) => (
                        <li
                          key={stepIndex}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary font-medium">
                            {stepIndex + 1}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <Button variant="outline" className="w-full bg-transparent">
                    Start Learning Path
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Study Tips */}
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Study Tips & Best Practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studyTips.map((tip, index) => (
              <Card key={index} className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{tip.icon}</span>
                    <CardTitle className="text-lg text-foreground">
                      {tip.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-muted-foreground">
                    {tip.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-24 text-center">
          <Card className="bg-card border-border max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">
                Ready to Start?
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Explore our comprehensive resources to support your
                certification journey.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex gap-4 justify-center">
              <Link href="/resources">
                <Button variant="outline">Browse Resources</Button>
              </Link>
              <Link href="/#vendors">
                <Button>View Certifications</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
