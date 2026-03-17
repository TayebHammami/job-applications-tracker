"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import { createJobApplication } from "@/lib/actions/job-application";

type CreateJobApplicationProps = {
  boardId: string;
  columnId: string;
};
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

const INITIAL = {
  company: "",
  position: "",
  location: "",
  salary: "",
  jobUrl: "",
  tags: "",
  description: "",
  notes: "",
};
export default function CreateJobApplication({
  boardId,
  columnId,
}: CreateJobApplicationProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    company: "",
    position: "",
    location: "",
    salary: "",
    jobUrl: "",
    tags: "",
    description: "",
    notes: "",
  });
  const handleChangeForm = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const result = await createJobApplication({
        ...formData,
        columnId,
        boardId,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter((tag) => tag.length > 0),
      });

      if (!result.error) {
        setFormData(INITIAL);
        setOpen(false);
      } else {
        console.error("Failed to create job :", result.error);
      }
    } catch (err) {
      console.error("Failed to create job application:", err);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="outline">
          <Plus />
          Add Job
        </Button>
      </DialogTrigger>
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
        <form className="space-y-4" onSubmit={handleSubmit}>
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
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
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
