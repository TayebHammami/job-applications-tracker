"use client";

import { Column, JobApplication } from "@/lib/models/models.types";
import React from "react";
import { Card, CardContent } from "./ui/card";
import { Edit2, ExternalLink, MoreVertical, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import {
  createJobApplication,
  deleteJobApplication,
} from "@/lib/actions/job-application";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { updateJobApplication } from "@/lib/actions/job-application";

interface JobApplicationCardProps {
  job: JobApplication;
  columns: Column[];
  dragHandleProps?: React.HTMLAttributes<HTMLDivElement>;
}
type FormData = {
  company: string;
  position: string;
  location: string;
  salary: string;
  jobUrl: string;
  tags: string;
  description: string;
  notes: string;
};
export default function JobApplicationCard({
  job,
  columns,
  dragHandleProps,
}: JobApplicationCardProps) {
  async function handleMove(newColumnId: string) {
    try {
      const result = await updateJobApplication(job._id, {
        columnId: newColumnId,
      });
    } catch (error) {
      console.error("Failed to move job application:", error);
    }
  }

  async function handleDelete() {
    try {
      const result = await deleteJobApplication(job._id);

      if (result.error) {
        // Optionally, you can add some feedback to the user here
        console.error("Failed to delete job application:", result.error);
      }
    } catch (error) {
      console.error("Failed to move job application:", error);
    }
  }
  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    try {
      const result = await updateJobApplication(job._id, {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag !== ""),
      });
      if (result.error) {
        setIsEditting(false);
      }
      if (result) {
        setIsEditting(false);
      }
    } catch (error) {
      console.error("Failed to move job application:", error);
    }
  }

  const [isEditting, setIsEditting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    company: job.company,
    position: job.position,
    location: job.location || "",
    salary: job.salary || "",
    jobUrl: job.jobUrl || "",
    tags: Array.isArray(job.tags) ? job.tags.join(", ") : "",
    description: job.description || "",
    notes: job.notes || "",
  });
  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Card
        className="cursor-pointer transition-shadow hover:shadow-lg bg-white group shadow-sm "
        {...dragHandleProps}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-muted-foreground mb-2">
                {job.position}
              </h3>
              <p className="text-xs text-muted-foreground mb-2">
                {job.company}
              </p>
              {job.description && (
                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                  {job.description}
                </p>
              )}
              {Array.isArray(job.tags) && job.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {job.tags.map((tag: string, index: number) => (
                    <span
                      key={`${tag}-${index}`}
                      className="px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {job.jobUrl && (
                <a
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-1"
                  target="_blank"
                  href={job.jobUrl}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
            <div className="flex items-start gap-1">
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onSelect={(e) => {
                      e.preventDefault();
                      setIsEditting(true);
                    }}
                  >
                    <Edit2 className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  {columns.length > 1 && (
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>Move to</DropdownMenuSubTrigger>

                      <DropdownMenuSubContent>
                        {columns
                          .filter((c) => c._id !== job.columnId)
                          .map((column) => (
                            <DropdownMenuItem
                              key={column._id}
                              onClick={() => handleMove(column._id)}
                            >
                              {column.name}
                            </DropdownMenuItem>
                          ))}
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                  )}
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() => handleDelete()}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isEditting} onOpenChange={setIsEditting}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Create Job Application
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {" "}
              Fill in the details of your job application to keep track of it.
            </DialogDescription>
          </DialogHeader>
          <form className="space-y-4" onSubmit={handleUpdate}>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <InputsAndLabels
                  id="company"
                  label="Company *"
                  formData={formData}
                  handleChangeForm={handleChangeForm}
                />

                <InputsAndLabels
                  id="position"
                  label="Position *"
                  formData={formData}
                  handleChangeForm={handleChangeForm}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <InputsAndLabels
                  id="location"
                  label="Location"
                  formData={formData}
                  handleChangeForm={handleChangeForm}
                />

                <InputsAndLabels
                  id="salary"
                  label="Salary"
                  placeholder="e.g., $100 - $150"
                  formData={formData}
                  handleChangeForm={handleChangeForm}
                />
              </div>

              <InputsAndLabels
                id="jobUrl"
                label="Job URL"
                placeholder="e.g., https://company.com/job"
                formData={formData}
                handleChangeForm={handleChangeForm}
              />

              <InputsAndLabels
                id="tags"
                label="Tags (comma-separated)"
                placeholder="e.g., React, Tailwind"
                formData={formData}
                handleChangeForm={handleChangeForm}
              />

              <InputsAndLabels
                id="description"
                label="Description"
                placeholder="Additional information about the job"
                isTextarea
                formData={formData}
                handleChangeForm={handleChangeForm}
              />

              <InputsAndLabels
                id="notes"
                label="Notes"
                isTextarea
                formData={formData}
                handleChangeForm={handleChangeForm}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditting(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );

  type Props = {
    id: keyof FormData;
    label: string;
    placeholder?: string;
    handleChangeForm: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => void;
    formData: FormData;
    isTextarea?: boolean;
  };

  function InputsAndLabels({
    id,
    label,
    placeholder,
    handleChangeForm,
    formData,
    isTextarea = false,
  }: Props) {
    return (
      <div className="space-y-2">
        <Label htmlFor={id}>{label}</Label>

        {isTextarea ? (
          <Textarea
            id={id}
            name={id}
            rows={4}
            onChange={handleChangeForm}
            value={formData[id]}
            placeholder={placeholder}
          />
        ) : (
          <Input
            id={id}
            name={id}
            placeholder={placeholder}
            onChange={handleChangeForm}
            value={formData[id]}
          />
        )}
      </div>
    );
  }
}
