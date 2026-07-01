"use client";

import { Building2, LifeBuoy, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { MarketingSection, SectionHeading } from "@/components/marketing/bits";
import { Faq } from "@/components/marketing/faq";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/input";

const channels = [
  { icon: Mail, label: "Email", value: "hello@contractflow.com" },
  { icon: Phone, label: "Phone", value: "+1 (415) 555-0148" },
  { icon: MapPin, label: "Office", value: "548 Market St, San Francisco, CA" },
  { icon: Building2, label: "Sales", value: "sales@contractflow.com" },
];

const faqs = [
  {
    question: "How quickly will I hear back?",
    answer:
      "Our support team typically responds within one business day. Sales inquiries are usually answered the same day.",
  },
  {
    question: "Do you offer onboarding help?",
    answer:
      "Yes — Business plan customers get a dedicated manager who helps with setup, team roles, and best practices.",
  },
  {
    question: "Where can I get account help?",
    answer:
      "Signed-in members can reach support directly from the in-app help menu, with full context attached automatically.",
  },
];

export default function ContactPage() {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "general",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email))
      next.email = "Enter a valid email.";
    if (form.message.trim().length < 10)
      next.message = "Tell us a little more (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Message sent",
        description: "We'll get back to you shortly.",
      });
      setForm({ name: "", email: "", topic: "general", message: "" });
    }, 800);
  };

  return (
    <>
      <MarketingSection className="!pb-10">
        <SectionHeading
          eyebrow="Contact"
          title="Talk to the ContractFlow team"
          description="Questions about the product, pricing, or a partnership? We'd love to hear from you."
        />
      </MarketingSection>

      <MarketingSection className="!pt-0">
        <div className="grid gap-8 lg:grid-cols-5">
          <Card className="p-7 lg:col-span-3">
            <form onSubmit={submit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full name"
                  htmlFor="name"
                  required
                  error={errors.name}
                >
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={!!errors.name}
                    placeholder="Jordan Avery"
                  />
                </Field>
                <Field
                  label="Email"
                  htmlFor="email"
                  required
                  error={errors.email}
                >
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    aria-invalid={!!errors.email}
                    placeholder="you@company.com"
                  />
                </Field>
              </div>
              <Field label="Topic" htmlFor="topic">
                <Select
                  id="topic"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                >
                  <option value="general">General inquiry</option>
                  <option value="sales">Sales & Business plan</option>
                  <option value="support">Account support</option>
                  <option value="partnership">Partnership</option>
                </Select>
              </Field>
              <Field
                label="Message"
                htmlFor="message"
                required
                error={errors.message}
              >
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  aria-invalid={!!errors.message}
                  placeholder="How can we help?"
                  rows={5}
                />
              </Field>
              <Button type="submit" loading={loading}>
                <Send className="size-4" /> Send message
              </Button>
            </form>
          </Card>

          <div className="space-y-4 lg:col-span-2">
            <Card className="p-6">
              <h3 className="text-sm font-semibold text-foreground">
                Contact details
              </h3>
              <ul className="mt-4 space-y-4">
                {channels.map((c) => {
                  const Icon = c.icon;
                  return (
                    <li key={c.label} className="flex items-center gap-3">
                      <span className="flex size-9 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground">
                        <Icon className="size-4.5" />
                      </span>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {c.label}
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {c.value}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Card>
            <Card className="p-6">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <LifeBuoy className="size-5" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-foreground">
                Support
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Already a member? Reach support from the in-app help menu for
                faster, context-aware help.
              </p>
            </Card>
          </div>
        </div>
      </MarketingSection>

      <MarketingSection className="border-t border-border bg-surface/40 !py-16">
        <SectionHeading eyebrow="FAQ" title="Before you reach out" />
        <div className="mx-auto mt-10 max-w-3xl">
          <Faq items={faqs} />
        </div>
      </MarketingSection>
    </>
  );
}
