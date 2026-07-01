"use client";

import { notFound, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { ChipSelect } from "@/components/ui/chip-select";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import { ALL_SKILLS, getProject, PROJECT_CATEGORIES } from "@/data/projects";

export default function EditProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const project = getProject(id);
  if (!project) notFound();

  const [form, setForm] = useState({
    title: project.title,
    category: project.category,
    description: project.description,
    skills: project.skills,
    type: project.type,
    budgetMin: String(project.budgetMin),
    budgetMax: String(project.budgetMax),
    duration: project.duration,
  });
  const set = (patch: Partial<typeof form>) => setForm({ ...form, ...patch });

  const save = () => {
    toast({
      title: "Project updated",
      description: "Your changes have been saved.",
    });
    router.push(`/client/projects/${project.id}`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit project"
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Projects", href: "/client/projects" },
          { label: project.title, href: `/client/projects/${project.id}` },
          { label: "Edit" },
        ]}
        badge={<StatusBadge status={project.status} />}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => router.push(`/client/projects/${project.id}`)}
            >
              Cancel
            </Button>
            <Button onClick={save}>Save changes</Button>
          </>
        }
      />

      <div className="mx-auto max-w-3xl space-y-6">
        <Section title="Project basics">
          <div className="space-y-4">
            <Field label="Project title" required>
              <Input
                value={form.title}
                onChange={(e) => set({ title: e.target.value })}
              />
            </Field>
            <Field label="Category">
              <Select
                value={form.category}
                onChange={(e) => set({ category: e.target.value })}
              >
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </Select>
            </Field>
            <Field label="Description">
              <Textarea
                value={form.description}
                onChange={(e) => set({ description: e.target.value })}
                rows={6}
              />
            </Field>
            <Field label="Required skills">
              <ChipSelect
                options={ALL_SKILLS.slice(0, 20)}
                selected={form.skills}
                onToggle={(s) =>
                  set({
                    skills: form.skills.includes(s)
                      ? form.skills.filter((x) => x !== s)
                      : [...form.skills, s],
                  })
                }
              />
            </Field>
          </div>
        </Section>

        <Section title="Budget & timeline">
          <div className="space-y-4">
            <Field label="Project type">
              <SegmentedControl
                value={form.type}
                onChange={(type) => set({ type })}
                options={[
                  { value: "fixed", label: "Fixed price" },
                  { value: "hourly", label: "Hourly rate" },
                ]}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Min budget ($)">
                <Input
                  type="number"
                  value={form.budgetMin}
                  onChange={(e) => set({ budgetMin: e.target.value })}
                />
              </Field>
              <Field label="Max budget ($)">
                <Input
                  type="number"
                  value={form.budgetMax}
                  onChange={(e) => set({ budgetMax: e.target.value })}
                />
              </Field>
            </div>
            <Field label="Expected duration">
              <Select
                value={form.duration}
                onChange={(e) => set({ duration: e.target.value })}
              >
                {[
                  "Less than 1 week",
                  "1–4 weeks",
                  "1–3 months",
                  "3–6 months",
                  "6+ months",
                ].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </Select>
            </Field>
          </div>
        </Section>
      </div>
    </div>
  );
}
