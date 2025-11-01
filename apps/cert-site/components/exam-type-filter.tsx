"use client";

import React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ExamLevel } from "@repo/db/db";
import { Button } from "./ui/button";
import { XIcon } from "lucide-react";

export const ExamTypeFilter = ({ examType }: { examType: ExamLevel }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentValue = searchParams.get("type") ?? examType;

  const handleChange = (value: ExamLevel) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("type", value);
    const newUrl = `${pathname}?${params.toString()}`;
    router.replace(newUrl, { scroll: false });
  };

  const handleClear = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("type");
    const newUrl = `${pathname}?${params.toString()}`;
    router.replace(newUrl, { scroll: false });
  };

  return (
    <div className="flex items-center gap-2">
      <Button size="icon" variant="outline" onClick={handleClear}>
        <XIcon />
      </Button>

      <Select value={currentValue} onValueChange={handleChange}>
        <SelectTrigger aria-label="Filter by type">
          <SelectValue placeholder="Filter: FREE / ASSOCIATE / EXPERT / PROFESSIONAL" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="FREE">Free</SelectItem>
          <SelectItem value="ASSOCIATE">Associate</SelectItem>
          <SelectItem value="EXPERT">Expert</SelectItem>
          <SelectItem value="PROFESSIONAL">Professional</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ExamTypeFilter;
