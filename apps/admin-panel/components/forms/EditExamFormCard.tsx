"use client";

import React, { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useToast } from "../ui/use-toast";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Check, HardHatIcon, PlusCircleIcon } from "lucide-react";
import EditExamForm from "./edit-exam-form";

const EditExamFormCard = ({
    examId,
    name,
    ExamLevel,
    timeAllowed,
    description,
    numberOfAttempts,
    questionsToShow,
}: {
    examId: string;
    name: string;
    description: string;
    ExamLevel: "ASSOCIATE" | "PROFESSIONAL" | "EXPERT" | undefined;
    timeAllowed: number;
    numberOfAttempts: number;
    questionsToShow: number;
}) => {
    const { toast } = useToast();
    const [openDialog, setOpenDialog] = useState(false);


    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogTrigger asChild>
                <Button variant={"outline"}>
                    Edit Exams Details <HardHatIcon className="h-4 w-4 ml-2" />
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl">

            </DialogContent>
        </Dialog>
    );
};

export default EditExamFormCard;
