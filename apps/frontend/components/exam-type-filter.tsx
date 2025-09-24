"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Filter, Users, Award, Star, Zap } from "lucide-react";

const examTypes = [
  {
    id: "free",
    title: "Free Certifications",
    icon: Zap,
    count: 24,
    description: "No-cost certifications to get started",
    color: "text-green-400",
    bgColor: "bg-green-400/10",
    examples: [
      "Google Analytics",
      "HubSpot Content Marketing",
      "Microsoft Learn",
    ],
  },
  {
    id: "associate",
    title: "Associate Level",
    icon: Users,
    count: 45,
    description: "Entry to mid-level professional certifications",
    color: "text-blue-400",
    bgColor: "bg-blue-400/10",
    examples: [
      "AWS Solutions Architect Associate",
      "Azure Administrator",
      "CCNA",
    ],
  },
  {
    id: "professional",
    title: "Professional Level",
    icon: Award,
    count: 32,
    description: "Advanced certifications for experienced professionals",
    color: "text-purple-400",
    bgColor: "bg-purple-400/10",
    examples: ["AWS Solutions Architect Professional", "CISSP", "CCNP"],
  },
  {
    id: "expert",
    title: "Expert Level",
    icon: Star,
    count: 18,
    description: "Master-level certifications for industry experts",
    color: "text-orange-400",
    bgColor: "bg-orange-400/10",
    examples: ["CCIE", "VCDX", "AWS Solutions Architect Expert"],
  },
];

export function ExamTypeFilter() {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button
          variant={selectedType === null ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedType(null)}
          className="gap-2"
        >
          <Filter className="w-4 h-4" />
          All Types
        </Button>
        {examTypes.map((type) => (
          <Button
            key={type.id}
            variant={selectedType === type.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedType(type.id)}
          >
            {type.title}
          </Button>
        ))}
      </div>

      {/* Exam Type Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {examTypes
          .filter((type) => selectedType === null || type.id === selectedType)
          .map((type) => {
            const Icon = type.icon;
            return (
              <Card
                key={type.id}
                className="p-6 bg-card border-border hover:bg-accent/30 transition-colors group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-lg ${type.bgColor}`}>
                    <Icon className={`w-6 h-6 ${type.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-card-foreground">
                        {type.title}
                      </h4>
                      <Badge variant="secondary" className="text-xs">
                        {type.count} exams
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {type.description}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                    Popular Examples
                  </p>
                  <div className="space-y-1">
                    {type.examples.map((example) => (
                      <div
                        key={example}
                        className="text-sm text-card-foreground hover:text-accent-foreground cursor-pointer transition-colors"
                      >
                        {example}
                      </div>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent"
                >
                  Browse {type.title}
                </Button>
              </Card>
            );
          })}
      </div>
    </div>
  );
}
